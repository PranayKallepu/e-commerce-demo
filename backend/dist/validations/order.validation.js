"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateOrder = void 0;
const validateOrder = (data) => {
    const { productId, quantity } = data;
    if (!productId) {
        return "Product ID is required";
    }
    if (!quantity || quantity <= 0) {
        return "Quantity must be at least 1";
    }
    return null;
};
exports.validateOrder = validateOrder;
