import { LocaitonIcon, SeatIcon, TimeIcon } from '@/assets/images';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { EventModel } from '../model/EventModel';

interface IEventDetailCard {
    event?: EventModel
}
export const EventDetailCard = ({ event }: IEventDetailCard) => {
    return (
        <View style={styles.container}>
            <View style={styles.ImageWrapper}>
                <Image
                    source={{ uri: event?.image }}
                    style={{ width: '100%', height: 180 }}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.textWrapper}>
                <View style={{ flexDirection: "row" }}>
                    <Text style={styles.title}>{event?.title}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Text style={styles.commonText}>{event?.description}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Text style={styles.commonText}>₹ {event?.price}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Text style={styles.commonText}>{event?.category}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Text style={styles.commonText}>{event?.organizer}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <TimeIcon width={12} height={12} style={{ marginRight: 7 }} />
                    <Text style={styles.commonText}>{event?.date}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <SeatIcon width={15} height={15} style={{ marginRight: 7 }} />
                    <Text style={styles.commonText}>{event?.availableSeats}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <LocaitonIcon width={20} height={20} style={{ marginRight: 7 }} />
                    <Text style={styles.commonText}>{event?.location}</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <TimeIcon width={12} height={12} style={{ marginRight: 7 }} />
                    <Text style={styles.commonText}>{event?.time}</Text>
                </View>
            </View>
        </View>
    )
}




const styles = StyleSheet.create({
    container: {
        width: "100%",
        borderRadius: 10,
        borderColor: "#c1c1c1",
        borderWidth: 0.5,
        marginVertical: 10,
        marginBottom: 30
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
        fontSize: 18,
        fontWeight: '500'
    },
    commonText: {
        fontSize: 15,
        color: "#1e1e1e",
        marginBottom: 3
    }
})