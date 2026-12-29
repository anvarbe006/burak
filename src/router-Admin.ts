import express, { Request, Response } from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controller";

/** Restaurant */
routerAdmin.get("/", restaurantController.goHome);
routerAdmin
  .get("/login", restaurantController.getLogin) // get malumotlarni shunchaki chiqarib berishi,  yoki pagega yonaltirishi mumkun
  .post("/login", restaurantController.processLogin); // maluotni ozgartirish uchun ishlatamiz (mutation) website post put delete harakatlarini qilolmaydi
routerAdmin
  .get("/signup", restaurantController.getSignup)
  .post("/signup", restaurantController.processSignup);

/** Product */
/** User */

export default routerAdmin;
