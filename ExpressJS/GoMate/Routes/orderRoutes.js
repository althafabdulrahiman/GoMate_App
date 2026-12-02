const express = require("express");
const router = express.Router();
const orderController = require("../Controllers/orderController");
const authMiddleware = require("../middlewares/Auth");
const requireRole = require("../middlewares/requireRole");
const orderModel = require("../Models/orderModel");
const driverModel = require("../Models/driverModel");
const mongoose = require("mongoose");

router.post("/add", authMiddleware, requireRole("admin", "user"), async (req, res, next) => {
  try {
    const {
      StartLocation,
      DropLocation,
      StartDate,
      EndDate,
      ServiceType,
      PassengersCount,
      GoodsWeight,
      Distance,
      Purpose,
      Status,
    } = req.body;

    const newData = await orderController.insert(
      StartLocation,
      DropLocation,
      StartDate,
      EndDate,
      ServiceType,
      PassengersCount,
      GoodsWeight,
      Distance,
      Purpose,
      Status
    );

    res.status(200).json({
      status: 200,
      message: "Data inserted",
      data: newData,
    });
  } catch (error) {
    res.status(400).json({
      status: 400,
      message: "Data not inserted",
    },EndDate);
  }
});

// Driver app: the logged-in driver's own profile and assigned orders
router.get("/my", authMiddleware, requireRole("driver"), async (req, res) => {
  try {
    if (!req.driverId) {
      return res
        .status(400)
        .json({ status: 400, message: "This login is not linked to a driver" });
    }

    const driver = await driverModel.findById(req.driverId, {
      Name: 1,
      Mobile: 1,
      License: 1,
      Status: 1,
    });

    const orders = await orderModel.aggregate([
      { $match: { Driver: new mongoose.Types.ObjectId(req.driverId) } },
      {
        $lookup: {
          from: "vehicles",
          localField: "Vehicle",
          foreignField: "_id",
          as: "Vehicle",
        },
      },
      { $unwind: { path: "$Vehicle", preserveNullAndEmptyArrays: true } },
      { $sort: { StartDate: 1 } },
    ]);

    res.status(200).json({
      status: 200,
      message: "data recieved",
      data: { driver, orders },
    });
  } catch (error) {
    res.status(400).json({ status: 400, message: "error occured" });
  }
});

router.get("/get", authMiddleware, requireRole("admin", "user"), async (req, res, next) => {
  try {
    const { id } = req.query;
    let newData;
    const {StartDate,EndDate}=req.query;

    if (id) {
      newData = await orderController.getOrderById(id);
    } 
    else if(StartDate || EndDate){
        newData=await orderController.getOrderByDate(StartDate,EndDate);
      }
      else
      {
      newData = await orderController.getOrder();
      }

    res.status(200).json({
      status: 200,
      message: "data recieved",
      data: newData,
    });
  } catch (error) {
    res.status(400).json({
      status: 400,
      message: "error occured",
    });
  }
});

router.get("/getUpdatedOrder", authMiddleware, requireRole("admin", "user"), async (req, res, next) => {
  try {
    const { id } = req.query;
    const newData = await orderController.getUpdatedOrder(id);

    res.status(200).json({
      status: 200,
      message: "data recieved",
      data: newData,
    });
  } catch (error) {
    res.status(400).json({
      status: 400,
      message: "error occured",
    });
  }
});

router.patch("/updateOrder", authMiddleware, requireRole("admin", "user"), async (req, res) => {
  try {
    const { id } = req.query;
    const { driverId, vehicleId } = req.body;

    const updatedOrder = await orderModel.findByIdAndUpdate(
      id,
      // { Driver: driverId },
      { Driver: driverId, Vehicle: vehicleId },
      { new: true }
    );

    res
      .status(200)
      .json({ status: 200, message: "order updated", data: updatedOrder });
  } catch (err) {
    res
      .status(400)
      .json({ status: 400, message: "Failed to update", error: err.message });
  }
});

router.put("/update", authMiddleware, requireRole("admin", "user"), async (req, res, next) => {
  try {
    const { id } = req.query;
    const {
      StartLocation,
      DropLocation,
      StartDate,
      EndDate,
      ServiceType,
      PassengersCount,
      GoodsWeight,
      Distance,
      Purpose,
      Status,
    } = req.body;

    const newData = await orderController.updateOrder(
      id,
      StartLocation,
      DropLocation,
      StartDate,
      EndDate,
      ServiceType,
      PassengersCount,
      GoodsWeight,
      Distance,
      Purpose,
      Status
    );

    res.status(200).json({
      status: 200,
      message: "data updated",
      data: newData,
    });
  } catch (error) {
    res.status(400).json({
      status: 400,
      message: "error occured",
    });
  }
});

router.delete("/delete", authMiddleware, requireRole("admin", "user"), async (req, res, next) => {
  try {
    const { id } = req.query;
    const newData = await orderController.deleteOrder(id);

    res.status(200).json({
      status: 200,
      message: "order deleted",
    });
  } catch (error) {
    res.status(400).json({
      status: 400,
      message: "error occured",
    });
  }
});

// router.get("/getByDate",authMiddleware,(req,res,next)=>{
//   try{
//     const {}=req.body
//   }catch(error)
//   {
//     res.status(400).json({message:"error occured"})
//   }
// })

module.exports = router;
