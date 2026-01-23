import { Request, Response } from "express";    
import { CartModel } from "../../models";

export const addItemToCart = async (req: Request, res: Response) => {
  try {
    await CartModel.create(req.body);
    res.status(201).send({ message: "Item added to cart successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal server error" });
  }    