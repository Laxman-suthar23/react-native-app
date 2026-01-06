import Button from '@/src/components/Button';
import CartHeader from '@/src/components/CartHeader';
import { EventDetailCard } from '@/src/components/EventDetailCard';
import { useEventDetailsViewModel } from '@/src/viewModel/EventDetailsViewModel';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './style';

export const EventDetailsScreen = () => {
    const { id } = useLocalSearchParams()
    const { bookEvent, getEventDetail, checkEventInCart } = useEventDetailsViewModel();
    const eventData = getEventDetail(id as string)
    useEffect(() => {
        console.log("event", eventData)
    }, [])

    if (!eventData) {
        return (
            <SafeAreaView style={styles.container}>
                <CartHeader pageName={'Event Details'} isBackButton={true} isCartButton={true} />
                <View style={styles.pageView}>
                    <Text>Event not found</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <CartHeader pageName={'Event Details'} isBackButton={true} isCartButton={true} />
            <View style={styles.pageView}>
                <EventDetailCard event={eventData} />
                <Button title={checkEventInCart(id as string) ? 'Remove From Cart' : 'Add to Cart'} onPress={() => bookEvent(eventData)} />
            </View>
        </SafeAreaView>
    );
};
