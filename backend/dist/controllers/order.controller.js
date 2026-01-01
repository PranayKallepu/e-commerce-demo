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
exports.createOrder = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const order_validation_1 = require("../validations/order.validation");
// CREATE ORDER
const createOrder = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const error = (0, order_validation_1.validateOrder)(req.body);
        if (error)
            return res.status(400).json({ error });
        const { productId, quantity } = req.body;
        const order = yield prisma_1.default.order.create({
            data: {
                productId,
                quantity,
            },
        });
        res.status(201).json(order);
    }
    catch (_a) {
        res.status(500).json({ error: "Failed to create order" });
    }
});
exports.createOrder = createOrder;
