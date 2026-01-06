import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const EventCard = ({ event, onPress }: any) => (
    <TouchableOpacity
        onPress={onPress}
        style={styles.container}
        activeOpacity={0.9}
    >
        <View style={styles.imageWrapper}>
            <Image
                source={{ uri: event?.image }}
                style={styles.image}
                resizeMode="cover"
            />
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.gradient}
            >
                <View style={styles.imageContent}>
                    {event?.category && (
                        <View style={styles.categoryBadge}>
                            <Text style={styles.categoryText}>{event.category}</Text>
                        </View>
                    )}
                    {event?.price && (
                        <View style={styles.priceBadge}>
                            <Text style={styles.priceText}>₹{event.price}</Text>
                        </View>
                    )}
                </View>
            </LinearGradient>
        </View>

        <View style={styles.textWrapper}>
            <Text style={styles.title} numberOfLines={2}>
                {event?.title}
            </Text>
            <Text style={styles.description} numberOfLines={2}>
                {event?.description}
            </Text>

            <View style={styles.footer}>
                {event?.date && (
                    <View style={styles.dateContainer}>
                        <Text style={styles.dateIcon}>📅</Text>
                        <Text style={styles.dateText}>{event.date}</Text>
                    </View>
                )}
                {event?.location && (
                    <View style={styles.locationContainer}>
                        <Text style={styles.locationIcon}>📍</Text>
                        <Text style={styles.locationText} numberOfLines={1}>
                            {event.location}
                        </Text>
                    </View>
                )}
            </View>
        </View>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        overflow: 'hidden',
    },
    imageWrapper: {
        height: 200,
        width: '100%',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '100%',
        justifyContent: 'space-between',
        padding: 12,
    },
    imageContent: {
        flex: 1,
        justifyContent: 'space-between',
    },
    categoryBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(76, 175, 80, 0.95)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    categoryText: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    priceBadge: {
        alignSelf: 'flex-end',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    priceText: {
        color: '#4CAF50',
        fontSize: 16,
        fontWeight: '700',
    },
    textWrapper: {
        padding: 16,
    },
    title: {
        color: '#1a1a1a',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 8,
        lineHeight: 24,
    },
    description: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
        marginBottom: 12,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f9ff',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        flex: 1,
    },
    dateIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    dateText: {
        fontSize: 12,
        color: '#2d3436',
        fontWeight: '600',
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff5f5',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        flex: 1,
    },
    locationIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    locationText: {
        fontSize: 12,
        color: '#2d3436',
        fontWeight: '600',
        flex: 1,
    },
});
