import { model, models, Schema } from "mongoose";

type Cart = {
  food: string;
  cardId?: string;
  quantity: string;
  status?: string;
  subtotal?: string;
  basePrice?: string;
  finalUnitPrice?: string;
  itemTotal?: string;
};

export const cartSchema = new Schema<Cart>({
  food: { type: String,  },
  cardId: { type: String },
  quantity: { type: String },
  status: { type: String },
  basePrice: { type: String },
  finalUnitPrice: { type: String },
  itemTotal: { type: String },
});

export const CartModel = models["Carts"] || model<Cart>("Cart", cartSchema);
