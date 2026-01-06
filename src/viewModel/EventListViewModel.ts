import { useMemo, useState } from 'react';
import { EventModel } from '../model/EventModel';
import { IEventCategory } from '../model/categories';
import { EventCategory } from '../types/categories';


export const useEventListViewModel = (events: EventModel[], mockCategories: IEventCategory[]) => {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');

    const filteredEvents = useMemo(() => {
        return events.filter(event => {
            const matchesSearch = event.title
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                selectedCategory === 'All' || event.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [events, search, selectedCategory]);



    return {
        search,
        setSearch,
        filteredEvents,
        categories: mockCategories,
        selectedCategory,
        setSelectedCategory
    };
}
