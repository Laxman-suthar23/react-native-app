import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const useCartViewModel = () => {
    const { cart, removeFromCart } = useContext(CartContext);

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return { cart, total, removeFromCart };
};
