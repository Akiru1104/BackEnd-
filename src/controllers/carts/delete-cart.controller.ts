import { Request, Response } from "express";
import { CartModel } from "../../models";

export const deleteCart = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    const deletedCart = await CartModel.findByIdAndDelete(id);
    res
      .status(200)
      .send({ message: "Cart deleted successfully", data: deletedCart });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal server error" });
  }
};
