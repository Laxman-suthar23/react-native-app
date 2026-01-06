import { createContext } from 'react';
import { CartItemModel } from '../model/CartItemModel';


interface CartContextType {
    cart: CartItemModel[];
    addToCart: (item: CartItemModel) => void;
    removeFromCart: (id: string) => void;
}

export const CartContext = createContext<CartContextType>({
    cart: [],
    addToCart: () => { },
    removeFromCart: () => { },
});
