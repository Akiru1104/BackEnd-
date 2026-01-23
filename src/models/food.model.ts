import { model, models, Schema } from "mongoose";

type Food = {
  title: string;
  description: string;
  calories: string;
  image?: string;
  price?: string;
};

export const foodSchema = new Schema<Food>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  calories: { type: String, required: true },
  price: { type: String },
  image: { type: String },
});

export const FoodModel = models["Foods"] || model<Food>("Food", foodSchema);
