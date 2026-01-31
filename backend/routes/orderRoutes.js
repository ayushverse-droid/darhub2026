import express from "express";
import {
  getStates,
  getDistrictsByState,
  getBlocksByDistrict,
} from "../controllers/locationController.js";
import { createOrder } from "../controllers/Admin.controller.js";
import { filterOrders, getAllCropsForSelect, getOrderById, getOrdersByUserId } from "../controllers/Booking.controller.js";

const orderRouter = express.Router();

// All states
orderRouter.post("/create-order", createOrder);
orderRouter.get("/crops/list", getAllCropsForSelect);
orderRouter.get("/getOrderById/:booking_id", getOrderById)
orderRouter.get("/getOrderByUserId/:user_id", getOrdersByUserId);
orderRouter.post("/filter-orders", filterOrders);
//authenticate


export default orderRouter;
