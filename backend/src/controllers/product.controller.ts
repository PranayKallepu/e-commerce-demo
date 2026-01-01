import { Request, Response } from "express";
import prisma from "../config/prisma";
import { validateProduct } from "../validations/product.validation";

// CREATE PRODUCT
export const createProduct = async (req: Request, res: Response) => {
    try {
        const error = validateProduct(req.body);
        if (error) return res.status(400).json({ error });

        const product = await prisma.product.create({
            data: req.body,
        });

        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({ error: "Failed to create product" });
    }
};

// GET ALL PRODUCTS
export const getProducts = async (_: Request, res: Response) => {
    try {
        const products = await prisma.product.findMany();
        res.json(products);
    } catch {
        res.status(500).json({ error: "Failed to fetch products" });
    }
};

// UPDATE PRODUCT
export const updateProduct = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        const product = await prisma.product.update({
            where: { id },
            data: req.body,
        });

        res.json(product);
    } catch {
        res.status(404).json({ error: "Product not found" });
    }
};

// DELETE PRODUCT
export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        // Delete associated orders first
        await prisma.$transaction([
            prisma.order.deleteMany({ where: { productId: id } }),
            prisma.product.delete({ where: { id } })
        ]);

        res.json({ message: "Product and associated orders deleted" });
    } catch (e: any) {
        console.error(e);
        res.status(500).json({ error: "Failed to delete product", details: e.message });
    }
};

// ADMIN VIEW ORDERS
export const getOrders = async (_: Request, res: Response) => {
    try {
        const orders = await prisma.order.findMany({
            include: { product: true },
        });
        res.json(orders);
    } catch {
        res.status(500).json({ error: "Failed to fetch orders" });
    }
};
