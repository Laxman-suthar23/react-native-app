import CartHeader from '@/src/components/CartHeader';
import { EventDetailCard } from '@/src/components/EventDetailCard';
import { useEventDetailsViewModel } from '@/src/viewModel/EventDetailsViewModel';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './style';

export const EventDetailsScreen = () => {
    const { id } = useLocalSearchParams();
    const { bookEvent, getEventDetail, checkEventInCart } = useEventDetailsViewModel();
    const eventData = getEventDetail(id as string);
    const isInCart = checkEventInCart(id as string);

    useEffect(() => {
        console.log("event", eventData);
    }, []);

    if (!eventData) {
        return (
            <SafeAreaView style={styles.container}>
                <CartHeader pageName={'Event Details'} isBackButton={true} isCartButton={true} />
                <View style={styles.errorContainer}>
                    <Text style={styles.errorIcon}>🎫</Text>
                    <Text style={styles.errorTitle}>Event not found</Text>
                    <Text style={styles.errorSubtitle}>
                        The event you're looking for doesn't exist or has been removed.
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <CartHeader pageName={'Event Details'} isBackButton={true} isCartButton={true} />
            <View style={styles.pageView}>
                <EventDetailCard event={eventData} />


                <View style={styles.bottomContainer}>
                    <TouchableOpacity
                        style={[
                            styles.actionButton,
                            isInCart && styles.removeButton
                        ]}
                        onPress={() => bookEvent(eventData)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.actionButtonText}>
                            {isInCart ? '✓ Remove From Cart' : '🎫 Add to Cart'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};