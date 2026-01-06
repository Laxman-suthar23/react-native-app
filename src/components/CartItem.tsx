import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Button from './Button';

export const CartItem = ({ item, onRemove }: any) => (
    <View style={styles.container}>
        <View style={styles.ImageWrapper}>
            <Image
                source={{ uri: item?.image }}
                style={{ width: '100%', height: 180 }}
                resizeMode="cover"
            />
        </View>
        <View style={styles.textWrapper}>
            <Text style={styles.title}>{item?.title}</Text>
            <Text style={styles.discription}>{item?.description}</Text>
            <Button title="Remove" onPress={onRemove} />
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        width: "100%",
        borderRadius: 10,
        borderColor: "#c1c1c1",
        borderWidth: 0.5,
        marginVertical: 10
    },
    ImageWrapper: {
        borderRadius: 10,
        overflow: 'hidden',
        height: 180,
        width: '100%',

    },
    textWrapper: {
        padding: 10
    },
    title: {
        color: "#000000",
        fontSize: 14,
        fontWeight: '500'
    },
    discription: {
        fontSize: 12,
        color: "#1e1e1e",
        marginBottom: 15
    }
})
