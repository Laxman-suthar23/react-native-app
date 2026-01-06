import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { EventModel } from '../model/EventModel';
import { mockEvents } from '../services/mockEvents';
import { useCartViewModel } from './CartViewModel';


export const useEventDetailsViewModel = () => {
    const { addToCart, removeFromCart } = useContext(CartContext);
    const { cart } = useCartViewModel();

    const bookEvent = (event: EventModel) => {
        if (checkEventInCart(event.id)) {
            removeFromCart(event.id);
        } else {
            addToCart({ ...event, quantity: 1 });
        }
    };

    const getEventDetail = (id: string) => {
        return mockEvents.find(item => item.id === id);
    }

    const checkEventInCart = (id: string) => {
        return cart.find(item => item.id === id);
    }

    return { bookEvent, getEventDetail, checkEventInCart };
};
