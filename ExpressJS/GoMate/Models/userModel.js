const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  username: { type: String, require: true, unique: true },
  // Not set for accounts that only ever sign in with Google
  password: { type: String, default: null },

  // Optional for older accounts; required for email sign-up / password reset
  email: {
    type: String,
    lowercase: true,
    trim: true,
    unique: true,
    sparse: true, // allows many accounts without an email
  },
  // Google account id ("sub") once the user has signed in with Google
  googleId: { type: String, unique: true, sparse: true },

  // admin  : full access (drivers, vehicles, orders, users, driver logins)
  // user   : staff / dispatcher — orders and assignments, read-only fleet
  // driver : can only see their own assigned trips
  role: {
    type: String,
    enum: ["admin", "user", "driver"],
    default: "user",
  },
  // set only for role "driver": the driver record this login belongs to
  driver: { type: mongoose.Schema.Types.ObjectId, ref: "Drivers", default: null },

  // Self sign-ups (email or Google) wait for an admin to approve them
  approved: { type: Boolean, default: false },

  // Forgot-password: sha256 of the emailed token, and when it expires
  resetTokenHash: { type: String, default: null },
  resetTokenExpires: { type: Date, default: null },

  createdAt: { type: Date, default: Date.now },
});

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;
