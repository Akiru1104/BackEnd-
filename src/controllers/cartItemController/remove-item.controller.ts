import { Request, Response } from "express";
import { CartModel } from "../../models";

export const deleteItemToCart = async (req: Request, res: Response) => {
  try {
    await CartModel.deleteOne(req.body);
    res.status(200).send({ message: "Item removed from cart successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal server error" });
  }
};
