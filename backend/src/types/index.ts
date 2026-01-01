export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    createdAt: Date;
}

export interface Order {
    id: number;
    productId: number;
    quantity: number;
    status: string;
    createdAt: Date;
}
