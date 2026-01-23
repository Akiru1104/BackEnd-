import { Request, Response } from "express";
import { FoodModel } from "../../models";

export const deleteFood = async (req: Request, res: Response) => {
  try {

    const deletedFood = await FoodModel.findByIdAndDelete(req.body.id);
    res
      .status(200)
      .send({ message: "Food deleted successfully", data: deletedFood });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal server error" });
  }
};
