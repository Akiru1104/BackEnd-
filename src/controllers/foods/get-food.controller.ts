import { Request, Response } from "express";
import { FoodModel } from "../../models";

export const getFood = async (req: Request, res: Response) => {
  try {
    const foods = await FoodModel.find();
    res.status(200).send({ foods: foods });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Aldaa garlaa" });
  }
};
