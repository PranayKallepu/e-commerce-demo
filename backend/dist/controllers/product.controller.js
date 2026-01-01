"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrders = exports.deleteProduct = exports.updateProduct = exports.getProducts = exports.createProduct = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const product_validation_1 = require("../validations/product.validation");
// CREATE PRODUCT
const createProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const error = (0, product_validation_1.validateProduct)(req.body);
        if (error)
            return res.status(400).json({ error });
        const product = yield prisma_1.default.product.create({
            data: req.body,
        });
        res.status(201).json(product);
    }
    catch (err) {
        res.status(500).json({ error: "Failed to create product" });
    }
});
exports.createProduct = createProduct;
// GET ALL PRODUCTS
const getProducts = (_, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const products = yield prisma_1.default.product.findMany();
        res.json(products);
    }
    catch (_a) {
        res.status(500).json({ error: "Failed to fetch products" });
    }
});
exports.getProducts = getProducts;
// UPDATE PRODUCT
const updateProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const product = yield prisma_1.default.product.update({
            where: { id },
            data: req.body,
        });
        res.json(product);
    }
    catch (_a) {
        res.status(404).json({ error: "Product not found" });
    }
});
exports.updateProduct = updateProduct;
// DELETE PRODUCT
const deleteProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        yield prisma_1.default.product.delete({ where: { id } });
        res.json({ message: "Product deleted" });
    }
    catch (_a) {
        res.status(404).json({ error: "Product not found" });
    }
});
exports.deleteProduct = deleteProduct;
// ADMIN VIEW ORDERS
const getOrders = (_, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orders = yield prisma_1.default.order.findMany({
            include: { product: true },
        });
        res.json(orders);
    }
    catch (_a) {
        res.status(500).json({ error: "Failed to fetch orders" });
    }
});
exports.getOrders = getOrders;
