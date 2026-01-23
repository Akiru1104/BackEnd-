import { Router } from "express";

import { createNewCart } from "../controllers/carts/create-cart.controller";

export const cartRouter = Router();

cartRouter.post("/create-cart", createNewCart);
