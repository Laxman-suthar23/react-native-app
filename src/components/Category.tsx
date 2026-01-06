import { LinearGradient } from 'expo-linear-gradient'
import React from "react"
import { StyleSheet, Text, TouchableOpacity } from "react-native"

interface ICategory {
    title: string
    isSelected: boolean
    onPress: (val: string) => void
}

const Category = ({
    title,
    isSelected,
    onPress
}: ICategory) => {
    if (isSelected) {
        return (
            <TouchableOpacity
                onPress={() => onPress(title)}
                style={styles.touchable}
                activeOpacity={0.8}
            >
                <LinearGradient
                    colors={['#4CAF50', '#45a049']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientContainer}
                >
                    <Text style={styles.selectedTitle}>{title}</Text>
                </LinearGradient>
            </TouchableOpacity>
        )
    }

    return (
        <TouchableOpacity
            onPress={() => onPress(title)}
            style={styles.container}
            activeOpacity={0.7}
        >
            <Text style={styles.title}>{title}</Text>
        </TouchableOpacity>
    )
}

export default Category;

const styles = StyleSheet.create({
    touchable: {
        marginRight: 12,
    },
    container: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 25,
        marginRight: 12,
        minWidth: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    gradientContainer: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 25,
        minWidth: 100,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#4CAF50',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    title: {
        fontSize: 15,
        color: '#495057',
        fontWeight: '600',
    },
    selectedTitle: {
        fontSize: 15,
        color: '#ffffff',
        fontWeight: '700',
        letterSpacing: 0.5,
    }
});