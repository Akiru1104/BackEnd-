import { createNewFood } from "../controllers/foods/create-new-food.controller";
import { getFood } from "../controllers/foods/get-food.controller";
import { updateFood } from "../controllers/foods/update-food.controller";
import { Router } from "express";
import { deleteFood } from "../controllers/foods/delete-food.controller";

export const foodRouter = Router();

foodRouter.post("/create-food", createNewFood);
foodRouter.get("/get-food", getFood);
foodRouter.delete("/delete-food", deleteFood);
foodRouter.put("/update-food", updateFood);
