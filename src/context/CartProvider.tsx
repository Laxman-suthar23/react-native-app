import React, { useState } from 'react';
import { CartItemModel } from '../model/CartItemModel';
import { CartContext } from './CartContext';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItemModel[]>([]);

    const addToCart = (item: CartItemModel) => {
        setCart(prev => [...prev, item]);
    };

    const removeFromCart = (id: string) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
};
