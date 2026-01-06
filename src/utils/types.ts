export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: 'Hibachi' | 'Sushi' | 'Entradas' | 'Bebidas' | 'Postres';
    image: string;
    available: boolean;
}

export interface CartItem extends MenuItem {
    quantity: number;
}

export interface Order {
    id: string;
    userId: string;
    items: CartItem[];
    subtotal: number;
    tax: number;
    total: number;
    status: 'pending' | 'preparing' | 'delivered' | 'cancelled';
    createdAt: string;
    address: string;
}

export type MainStackParamList = {
    Welcome: undefined;
    Home: undefined;
    Detail: { item: any };
    Cart: undefined;
    Checkout: undefined;
};
