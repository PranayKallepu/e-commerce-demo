interface ProductInput {
    name: string;
    description: string;
    price: number;
    imageUrl: string;
}

export const validateProduct = (data: ProductInput): string | null => {
    const { name, description, price, imageUrl } = data;

    if (!name || !description || !imageUrl) {
        return "All fields are required";
    }

    if (price <= 0) {
        return "Price must be greater than zero";
    }

    return null;
};
