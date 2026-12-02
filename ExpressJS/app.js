require("dotenv").config();
const connectDB = require("./config/db");
connectDB();
var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var cors = require("cors");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");

var driverRouter = require("./GoMate/Routes/driverRoutes");
var vehicleRouter = require("./GoMate/Routes/vehicleRoutes");
var orderRouter = require("./GoMate/Routes/orderRoutes");
var loginRouter = require("./GoMate/Routes/userRoutes");

var app = express();

app.use(cors());


app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/users", usersRouter);

app.use("/drivers", driverRouter);
app.use("/vehicles", vehicleRouter);
app.use("/orders", orderRouter);
app.use("/auth", loginRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({
    message: err.message,
    error: req.app.get("env") === "development" ? err : {},
  });
});
module.exports = app;
