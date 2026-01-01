import { Request, Response } from "express";
import prisma from "../config/prisma";
import { validateOrder } from "../validations/order.validation";

// CREATE ORDER
export const createOrder = async (req: Request, res: Response) => {
    try {
        const error = validateOrder(req.body);
        if (error) return res.status(400).json({ error });

        const { productId, quantity } = req.body;

        const order = await prisma.order.create({
            data: {
                productId,
                quantity,
            },
        });

        res.status(201).json(order);
    } catch {
        res.status(500).json({ error: "Failed to create order" });
    }
};
