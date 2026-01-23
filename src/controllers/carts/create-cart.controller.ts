import { Request, Response } from "express";
import { CartModel } from "../../models";

export const createNewCart = async (req: Request, res: Response) => {
  try {
    await CartModel.create(req.body);
    res.status(201).send({ message: "Cart created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal server error" });
  }
};
