const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { OAuth2Client } = require("google-auth-library");
const User = require("../Models/userModel");
const { sendPasswordResetEmail } = require("./mailService");

const secretKey = "my_secretKey";
const RESET_TOKEN_MINUTES = 30;

// Error with an HTTP status the route can pass straight to the client
const httpError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const normalizeEmail = (email) => (email || "").trim().toLowerCase();

// One-time upgrade for accounts created before roles / approval existed.
const ensureMigrations = async () => {
  await User.updateMany(
    { username: "admin", role: { $exists: false } },
    { $set: { role: "admin" } }
  );
  await User.updateMany({ role: { $exists: false } }, { $set: { role: "user" } });
  // Accounts that existed before approval was added keep working
  await User.updateMany(
    { approved: { $exists: false } },
    { $set: { approved: true } }
  );
};
ensureMigrations().catch((err) =>
  console.error("User migration failed:", err.message)
);

// Build the app login token + session info for a user
const issueSession = (user) => {
  const role = user.role || "user";
  const driverId = user.driver ? String(user.driver) : null;
  const token = jwt.sign({ id: user._id, role, driverId }, secretKey, {
    expiresIn: "1d",
  });
  return {
    token,
    role,
    username: user.username,
    email: user.email || null,
    driverId,
  };
};

const assertApproved = (user) => {
  if (!user.approved) {
    throw httpError(
      403,
      "Your account is waiting for admin approval. Please try again later."
    );
  }
};

// Make a unique username from a starting point (e.g. the email's local part)
const uniqueUsername = async (base) => {
  const clean = (base || "user").toLowerCase().replace(/[^a-z0-9._-]/g, "") || "user";
  let candidate = clean;
  let n = 1;
  while (await User.exists({ username: candidate })) {
    n += 1;
    candidate = `${clean}${n}`;
  }
  return candidate;
};

// ---------------- Sign up / sign in ----------------

// Public sign-up: creates a Staff account that waits for admin approval.
const register = async (username, password, email) => {
  email = normalizeEmail(email);
  username = (username || "").trim();

  if (!password || password.length < 6)
    throw httpError(400, "Password must be at least 6 characters.");
  if (email && !EMAIL_RE.test(email))
    throw httpError(400, "Please enter a valid email address.");
  if (!username && !email)
    throw httpError(400, "Username or email is required.");

  if (!username) username = await uniqueUsername(email.split("@")[0]);
  else if (await User.exists({ username }))
    throw httpError(400, "That username is already taken.");

  if (email && (await User.exists({ email })))
    throw httpError(400, "An account with this email already exists.");

  const hashpassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    username,
    email: email || undefined,
    password: hashpassword,
    role: "user",
    approved: false,
  });

  return { _id: newUser._id, username: newUser.username, email: newUser.email };
};

// `identifier` can be the username or the email address.
const login = async (identifier, password) => {
  const id = (identifier || "").trim();
  const user = await User.findOne(
    id.includes("@") ? { email: normalizeEmail(id) } : { username: id }
  );

  if (!user || !user.password) throw httpError(400, "Invalid username or password.");

  const match = await bcrypt.compare(password || "", user.password);
  if (!match) throw httpError(400, "Invalid username or password.");

  assertApproved(user);
  return issueSession(user);
};

// ---------------- Google sign-in ----------------

let googleClient = null;
const getGoogleClient = () => {
  if (!googleClient) googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  return googleClient;
};

// `credential` is the ID token the Google button gives the browser.
// Signs in an existing account, links Google to an account with the same
// email, or creates a new Staff account (which then needs admin approval).
const googleLogin = async (credential) => {
  if (!process.env.GOOGLE_CLIENT_ID)
    throw httpError(503, "Google sign-in is not configured on the server.");
  if (!credential) throw httpError(400, "Missing Google credential.");

  let payload;
  try {
    const ticket = await getGoogleClient().verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    payload = ticket.getPayload();
  } catch {
    throw httpError(401, "Google sign-in failed. Please try again.");
  }

  if (!payload?.email || !payload.email_verified)
    throw httpError(401, "Your Google email address is not verified.");

  const email = normalizeEmail(payload.email);
  let user =
    (await User.findOne({ googleId: payload.sub })) ||
    (await User.findOne({ email }));

  let created = false;
  if (user) {
    if (!user.googleId) {
      user.googleId = payload.sub;
      await user.save();
    }
  } else {
    user = await User.create({
      username: await uniqueUsername(email.split("@")[0]),
      email,
      googleId: payload.sub,
      role: "user",
      approved: false,
    });
    created = true;
  }

  if (!user.approved) {
    throw httpError(
      403,
      created
        ? "Account created with Google. An admin needs to approve it before you can sign in."
        : "Your account is waiting for admin approval. Please try again later."
    );
  }
  return issueSession(user);
};

// ---------------- Forgot / reset password ----------------

const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

// Always resolves the same way so callers can't tell which emails exist.
const forgotPassword = async (email) => {
  email = normalizeEmail(email);
  if (!EMAIL_RE.test(email)) return;

  const user = await User.findOne({ email });
  if (!user) return;

  const token = crypto.randomBytes(32).toString("hex");
  user.resetTokenHash = hashToken(token);
  user.resetTokenExpires = new Date(Date.now() + RESET_TOKEN_MINUTES * 60 * 1000);
  await user.save();

  const base = process.env.FRONTEND_URL || "http://localhost:5173";
  const link = `${base}/reset-password?token=${token}`;
  await sendPasswordResetEmail(user.email, user.username, link);
};

const resetPassword = async (token, password) => {
  if (!token) throw httpError(400, "This reset link is invalid.");
  if (!password || password.length < 6)
    throw httpError(400, "Password must be at least 6 characters.");

  const user = await User.findOne({
    resetTokenHash: hashToken(token),
    resetTokenExpires: { $gt: new Date() },
  });
  if (!user)
    throw httpError(400, "This reset link is invalid or has expired. Please request a new one.");

  user.password = await bcrypt.hash(password, 10);
  user.resetTokenHash = null;
  user.resetTokenExpires = null;
  await user.save();
};

// ---------------- Driver login accounts (admin only) ----------------

const createDriverAccount = async (driverId, username, password, email) => {
  email = normalizeEmail(email);
  if (!driverId || !username || !password)
    throw httpError(400, "Driver, username and password are required.");
  if (email && !EMAIL_RE.test(email))
    throw httpError(400, "Please enter a valid email address.");

  if (await User.findOne({ driver: driverId }))
    throw httpError(400, "This driver already has a login.");
  if (await User.findOne({ username }))
    throw httpError(400, "Username is already taken.");
  if (email && (await User.findOne({ email })))
    throw httpError(400, "An account with this email already exists.");

  const hashpassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    username,
    email: email || undefined,
    password: hashpassword,
    role: "driver",
    driver: driverId,
    approved: true, // created by an admin
  });
  return { _id: user._id, username: user.username, driver: user.driver };
};

const getDriverAccounts = async () => {
  return User.find({ role: "driver" }, { username: 1, driver: 1, email: 1 });
};

const deleteDriverAccount = async (driverId) => {
  return User.deleteMany({ role: "driver", driver: driverId });
};

// ---------------- Staff / admin user management (admin only) ----------------

const listUsers = async () => {
  const users = await User.find(
    { role: { $ne: "driver" } },
    { username: 1, email: 1, role: 1, approved: 1, googleId: 1, createdAt: 1 }
  ).sort({ approved: 1, createdAt: -1 });
  return users.map((u) => ({
    _id: u._id,
    username: u.username,
    email: u.email || null,
    role: u.role,
    approved: u.approved,
    google: Boolean(u.googleId),
    createdAt: u.createdAt,
  }));
};

// changes: { approved?, role? ("admin" | "user"), email? }
const updateUser = async (id, changes, actingUserId) => {
  const user = await User.findById(id);
  if (!user || user.role === "driver") throw httpError(404, "User not found.");

  const isSelf = String(user._id) === String(actingUserId);

  if (changes.role !== undefined) {
    if (!["admin", "user"].includes(changes.role))
      throw httpError(400, "Role must be admin or user.");
    if (isSelf && changes.role !== "admin")
      throw httpError(400, "You can't remove your own admin role.");
    user.role = changes.role;
  }
  if (changes.approved !== undefined) {
    if (isSelf && !changes.approved)
      throw httpError(400, "You can't un-approve your own account.");
    user.approved = Boolean(changes.approved);
  }
  if (changes.email !== undefined) {
    const email = normalizeEmail(changes.email);
    if (email && !EMAIL_RE.test(email))
      throw httpError(400, "Please enter a valid email address.");
    if (email && (await User.exists({ email, _id: { $ne: user._id } })))
      throw httpError(400, "Another account already uses this email.");
    user.email = email || undefined;
  }

  await user.save();
  return { _id: user._id };
};

const deleteUser = async (id, actingUserId) => {
  if (String(id) === String(actingUserId))
    throw httpError(400, "You can't delete your own account.");
  const user = await User.findById(id);
  if (!user || user.role === "driver") throw httpError(404, "User not found.");
  await user.deleteOne();
};

module.exports = {
  register,
  login,
  googleLogin,
  forgotPassword,
  resetPassword,
  createDriverAccount,
  getDriverAccounts,
  deleteDriverAccount,
  listUsers,
  updateUser,
  deleteUser,
};
