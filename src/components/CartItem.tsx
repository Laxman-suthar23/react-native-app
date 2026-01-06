import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const CartItem = ({ item, onRemove }: any) => (
    <View style={styles.container}>
        <View style={styles.contentWrapper}>
            <View style={styles.imageWrapper}>
                <Image
                    source={{ uri: item?.image }}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.detailsWrapper}>
                <Text style={styles.title} numberOfLines={2}>
                    {item?.title}
                </Text>
                <Text style={styles.description} numberOfLines={2}>
                    {item?.description}
                </Text>
                <View style={styles.bottomRow}>
                    <Text style={styles.price}>₹{item?.price}</Text>
                    <TouchableOpacity
                        style={styles.removeButton}
                        onPress={onRemove}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.removeButtonText}>Remove</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    contentWrapper: {
        flexDirection: 'row',
        padding: 12,
    },
    imageWrapper: {
        borderRadius: 10,
        overflow: 'hidden',
        width: 100,
        height: 100,
        backgroundColor: '#f5f5f5',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    detailsWrapper: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'space-between',
    },
    title: {
        color: '#1a1a1a',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    description: {
        fontSize: 13,
        color: '#666666',
        lineHeight: 18,
        marginBottom: 8,
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2d3436',
    },
    removeButton: {
        backgroundColor: '#ff3b30',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    removeButtonText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
});