import CartHeader from '@/src/components/CartHeader';
import SearchBar from '@/src/components/SearchBar';
import { mockCategories } from '@/src/services/mockCategories';
import { mockEvents } from '@/src/services/mockEvents';
import { useEventListViewModel } from '@/src/viewModel/EventListViewModel';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Category from '../../components/Category';
import { EventCard } from '../../components/EventCard';
import { styles } from './style';


export const EventListScreen = () => {
    const router = useRouter()
    const {
        search,
        setSearch,
        filteredEvents,
        categories,
        selectedCategory,
        setSelectedCategory
    } = useEventListViewModel(
        mockEvents,
        mockCategories
    );

    useEffect(() => {
        console.log(filteredEvents)
    }, [])
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <CartHeader isCartButton={true} />
            <View style={styles.pageView}>
                <SearchBar placeholder="Search" value={search} onChangeText={setSearch} />

                <FlatList
                    data={categories}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }: any) => <Category title={item?.name} onPress={() => setSelectedCategory(item?.name)} isSelected={selectedCategory == item?.name} />}
                    contentContainerStyle={{ paddingVertical: 15 }}

                />


                <FlatList
                    data={filteredEvents}
                    keyExtractor={item => `${item.id}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <EventCard
                            event={item}
                            onPress={() => {
                                router.push(`/event/${item.id}`)
                            }
                            }
                        />
                    )}
                />
            </View>
        </SafeAreaView>
    );
};
