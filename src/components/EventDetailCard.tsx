import { LocaitonIcon, SeatIcon, TimeIcon } from '@/assets/images';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EventModel } from '../model/EventModel';

interface IEventDetailCard {
    event?: EventModel
}

export const EventDetailCard = ({ event }: IEventDetailCard) => {
    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: event?.image }}
                    style={styles.image}
                    resizeMode="cover"
                />
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.7)']}
                    style={styles.gradient}
                />
                <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{event?.category}</Text>
                </View>
            </View>

            {/* Content Section */}
            <View style={styles.contentWrapper}>
                {/* Title Section */}
                <View style={styles.titleSection}>
                    <Text style={styles.title}>{event?.title}</Text>
                    <View style={styles.priceContainer}>
                        <Text style={styles.priceLabel}>Price</Text>
                        <Text style={styles.price}>₹{event?.price}</Text>
                    </View>
                </View>

                {/* Description */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About Event</Text>
                    <Text style={styles.description}>{event?.description}</Text>
                </View>


                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Event Details</Text>

                    <View style={styles.detailsGrid}>

                        <View style={styles.detailCard}>
                            <View style={styles.iconWrapper}>
                                <TimeIcon width={20} height={20} />
                            </View>
                            <View style={styles.detailContent}>
                                <Text style={styles.detailLabel}>Date & Time</Text>
                                <Text style={styles.detailValue}>{event?.date}</Text>
                                <Text style={styles.detailValue}>{event?.time}</Text>
                            </View>
                        </View>


                        <View style={styles.detailCard}>
                            <View style={styles.iconWrapper}>
                                <LocaitonIcon width={20} height={20} />
                            </View>
                            <View style={styles.detailContent}>
                                <Text style={styles.detailLabel}>Location</Text>
                                <Text style={styles.detailValue}>{event?.location}</Text>
                            </View>
                        </View>


                        <View style={styles.detailCard}>
                            <View style={styles.iconWrapper}>
                                <SeatIcon width={20} height={20} />
                            </View>
                            <View style={styles.detailContent}>
                                <Text style={styles.detailLabel}>Available Seats</Text>
                                <Text style={styles.detailValue}>{event?.availableSeats} seats</Text>
                            </View>
                        </View>


                        <View style={styles.detailCard}>
                            <View style={styles.iconWrapper}>
                                <Text style={styles.organizerIcon}>👤</Text>
                            </View>
                            <View style={styles.detailContent}>
                                <Text style={styles.detailLabel}>Organized by</Text>
                                <Text style={styles.detailValue}>{event?.organizer}</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    imageContainer: {
        width: '100%',
        height: 280,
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
        height: 120,
    },
    categoryBadge: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: 'rgba(76, 175, 80, 0.95)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    categoryText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    contentWrapper: {
        padding: 20,
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -24,
    },
    titleSection: {
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1a1a1a',
        marginBottom: 16,
        lineHeight: 36,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f9ff',
        padding: 16,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#4CAF50',
    },
    priceLabel: {
        fontSize: 16,
        color: '#666666',
        marginRight: 12,
        fontWeight: '500',
    },
    price: {
        fontSize: 32,
        fontWeight: '700',
        color: '#4CAF50',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1a1a1a',
        marginBottom: 16,
    },
    description: {
        fontSize: 16,
        color: '#4a4a4a',
        lineHeight: 24,
    },
    detailsGrid: {
        gap: 12,
    },
    detailCard: {
        flexDirection: 'row',
        backgroundColor: '#f8f9fa',
        padding: 16,
        borderRadius: 12,
        alignItems: 'flex-start',
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    iconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    organizerIcon: {
        fontSize: 20,
    },
    detailContent: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 12,
        color: '#666666',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 15,
        color: '#1a1a1a',
        fontWeight: '500',
        lineHeight: 20,
    },
});