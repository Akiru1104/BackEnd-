import { Request, Response } from "express";
import { CartModel } from "../../models";

export const updateCartItemQuantity = async (req: Request, res: Response) => {
  try {
    const { id, quantity } = req.body;

    const updatedCartItem = await CartModel.findByIdAndUpdate(
      id,
      { quantity },
      { new: true },
    );

    res
      .status(200)
      .send({
        message: "Cart item quantity updated successfully",
        data: updatedCartItem,
      });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Internal server error" });
  }
};
