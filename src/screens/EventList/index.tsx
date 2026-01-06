import CartHeader from '@/src/components/CartHeader';
import SearchBar from '@/src/components/SearchBar';
import { mockCategories } from '@/src/services/mockCategories';
import { mockEvents } from '@/src/services/mockEvents';
import { useEventListViewModel } from '@/src/viewModel/EventListViewModel';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Category from '../../components/Category';
import { EventCard } from '../../components/EventCard';
import { styles } from './style';

export const EventListScreen = () => {
    const router = useRouter();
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
        console.log(filteredEvents);
    }, []);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <CartHeader isCartButton={true} />
            <ScrollView
                style={styles.pageView}
                showsVerticalScrollIndicator={false}
                nestedScrollEnabled={true}
            >
                <View style={styles.headerSection}>
                    <Text style={styles.welcomeText}>Discover</Text>
                    <Text style={styles.headerTitle}>Amazing Events</Text>
                </View>

                <View style={styles.searchSection}>
                    <SearchBar
                        placeholder="Search events..."
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>

                <View style={styles.categoriesSection}>
                    <Text style={styles.sectionTitle}>Categories</Text>
                    <FlatList
                        data={categories}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item }: any) => (
                            <Category
                                title={item?.name}
                                onPress={() => setSelectedCategory(item?.name)}
                                isSelected={selectedCategory === item?.name}
                            />
                        )}
                        contentContainerStyle={styles.categoriesList}
                        scrollEnabled={true}
                    />
                </View>

                <View style={styles.eventsSection}>
                    <View style={styles.eventsSectionHeader}>
                        <Text style={styles.sectionTitle}>
                            {selectedCategory === 'All' ? 'All Events' : selectedCategory}
                        </Text>
                        <Text style={styles.eventCount}>
                            {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
                        </Text>
                    </View>

                    {filteredEvents.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyIcon}>🎫</Text>
                            <Text style={styles.emptyTitle}>No events found</Text>
                            <Text style={styles.emptySubtitle}>
                                Try adjusting your search or category filter
                            </Text>
                        </View>
                    ) : (
                        <View>
                            {filteredEvents.map((item) => (
                                <EventCard
                                    key={item.id}
                                    event={item}
                                    onPress={() => router.push(`/event/${item.id}`)}
                                />
                            ))}
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};