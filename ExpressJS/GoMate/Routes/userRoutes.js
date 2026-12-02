const express = require("express");
const router = express.Router();
const userController = require("../Controllers/userController");
const authMiddleware = require("../middlewares/Auth");
const requireRole = require("../middlewares/requireRole");
const { isMailConfigured } = require("../Services/mailService");

// const secretKey = "my_secretKey";

// router.post("/register", async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     const userExist = await User.findOne({ username });
//     if (userExist) return res.status(400).json({ message: "user exist" });

//     const hashpassword = await bcrypt.hash(password, 10);

//     const newUser = await User.create({
//       username,
//       password: hashpassword,
//     });
//     res.json({ status: 200, message: "user created", user: newUser });
//   } catch (error) {
//     res.json({ message: "user not created", error: error });
//   }
// });

// router.post("/login", async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     const user = await User.findOne({ username });
//     if (!user) return res.status(401).json({ message: "invalid credentials" });
//     const match = await bcrypt.compare(password, user.password);
//     if (!match) return res.status(401).json({ message: "invalid credentials" });
//     const token = jwt.sign({ id: user._id }, secretKey, { expiresIn: "1d" });
//     res.json({ message: "Login success", token: token });
//   } catch (error) {
//     res.status(400).json({ message: "invalid username or password" });
//   }
// });

// ---- Driver login accounts (admin only) ----

// List which drivers have a login: [{ _id, username, driver }]

// Create a login for a driver: body { driverId, username, password }

// Remove a driver's login: ?driverId=

// Send a service error to the client with its HTTP status (default 400)
const sendError = (res, error) =>
  res.status(error.status || 400).json({ message: error.message || "error occured" });

// What the login page can offer (Google button only when configured)
router.get("/config", (req, res) => {
  res.status(200).json({
    googleClientId: process.env.GOOGLE_CLIENT_ID || null,
    mailConfigured: isMailConfigured(),
  });
});

// Sign up with username / email / password. New accounts need admin approval.
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const newUser = await userController.register(username, password, email);

    res.status(200).json({
      message: "Account created. An admin needs to approve it before you can sign in.",
      data: newUser,
    });
  } catch (error) {
    sendError(res, error);
  }
});

// Sign in with username or email + password
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const session = await userController.login(username, password);
    res.status(200).json({ message: "login success", ...session });
  } catch (error) {
    sendError(res, error);
  }
});

// Sign in / sign up with Google: body { credential } from the Google button
router.post("/google", async (req, res) => {
  try {
    const session = await userController.googleLogin(req.body.credential);
    res.status(200).json({ message: "login success", ...session });
  } catch (error) {
    sendError(res, error);
  }
});

// Email a reset link. Always answers the same, so it never reveals
// whether an email address has an account.
router.post("/forgot-password", async (req, res) => {
  try {
    await userController.forgotPassword(req.body.email);
  } catch (error) {
    console.error("forgot-password:", error.message);
  }
  res.status(200).json({
    message: "If an account exists for that email, a reset link has been sent.",
  });
});

// Set a new password: body { token, password }
router.post("/reset-password", async (req, res) => {
  try {
    await userController.resetPassword(req.body.token, req.body.password);
    res.status(200).json({ message: "Password updated. You can now sign in." });
  } catch (error) {
    sendError(res, error);
  }
});

// ---- Staff / admin accounts (admin only) ----

router.get("/users", authMiddleware, requireRole("admin"), async (req, res) => {
  try {
    const data = await userController.listUsers();
    res.status(200).json({ message: "data recieved", data });
  } catch (error) {
    sendError(res, error);
  }
});

// body: { approved?, role?, email? }
router.patch("/users/:id", authMiddleware, requireRole("admin"), async (req, res) => {
  try {
    const { approved, role, email } = req.body;
    await userController.updateUser(
      req.params.id,
      { approved, role, email },
      req.userId
    );
    res.status(200).json({ message: "user updated" });
  } catch (error) {
    sendError(res, error);
  }
});

router.delete("/users/:id", authMiddleware, requireRole("admin"), async (req, res) => {
  try {
    await userController.deleteUser(req.params.id, req.userId);
    res.status(200).json({ message: "user deleted" });
  } catch (error) {
    sendError(res, error);
  }
});

// ---- Driver login accounts (admin only) ----

// List which drivers have a login: [{ _id, username, driver, email }]
router.get("/driverAccounts", authMiddleware, requireRole("admin"), async (req, res) => {
  try {
    const data = await userController.getDriverAccounts();
    res.status(200).json({ message: "data recieved", data });
  } catch (error) {
    sendError(res, error);
  }
});

// Create a login for a driver: body { driverId, username, password, email? }
router.post("/driverAccount", authMiddleware, requireRole("admin"), async (req, res) => {
  try {
    const { driverId, username, password, email } = req.body;
    const data = await userController.createDriverAccount(
      driverId,
      username,
      password,
      email
    );
    res.status(200).json({ message: "driver login created", data });
  } catch (error) {
    sendError(res, error);
  }
});

// Remove a driver's login: ?driverId=
router.delete("/driverAccount", authMiddleware, requireRole("admin"), async (req, res) => {
  try {
    await userController.deleteDriverAccount(req.query.driverId);
    res.status(200).json({ message: "driver login removed" });
  } catch (error) {
    sendError(res, error);
  }
});

module.exports = router;
