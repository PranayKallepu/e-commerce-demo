"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateProduct = void 0;
const validateProduct = (data) => {
    const { name, description, price, imageUrl } = data;
    if (!name || !description || !imageUrl) {
        return "All fields are required";
    }
    if (price <= 0) {
        return "Price must be greater than zero";
    }
    return null;
};
exports.validateProduct = validateProduct;
