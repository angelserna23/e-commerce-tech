export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image?: string;
    discountPercentage: number;
};

export interface CartItem extends Product {
    quantity: number;
}