interface OrderInput {
    productId: number;
    quantity: number;
}

export const validateOrder = (data: OrderInput): string | null => {
    const { productId, quantity } = data;

    if (!productId) {
        return "Product ID is required";
    }

    if (!quantity || quantity <= 0) {
        return "Quantity must be at least 1";
    }

    return null;
};
