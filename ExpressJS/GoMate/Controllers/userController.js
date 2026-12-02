const userService = require("../Services/userService");

const register = async (username, password, email) =>
  userService.register(username, password, email);

const login = async (identifier, password) =>
  userService.login(identifier, password);

const googleLogin = async (credential) => userService.googleLogin(credential);

const forgotPassword = async (email) => userService.forgotPassword(email);

const resetPassword = async (token, password) =>
  userService.resetPassword(token, password);

const createDriverAccount = async (driverId, username, password, email) =>
  userService.createDriverAccount(driverId, username, password, email);

const getDriverAccounts = async () => userService.getDriverAccounts();

const deleteDriverAccount = async (driverId) =>
  userService.deleteDriverAccount(driverId);

const listUsers = async () => userService.listUsers();

const updateUser = async (id, changes, actingUserId) =>
  userService.updateUser(id, changes, actingUserId);

const deleteUser = async (id, actingUserId) =>
  userService.deleteUser(id, actingUserId);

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
