import { Request, Response } from "express";
import { FoodModel } from "../../models";

export const updateFood = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    const updatedFood = await FoodModel.findByIdAndUpdate(id, {
      price: req.body.price,
      title: req.body.title,
      description: req.body.description,
      calories: req.body.calories,
      image: req.body.image,
    });
    res
      .status(200)
      .send({ message: "Food updated successfully", data: updatedFood });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Fail" });
  }
};
