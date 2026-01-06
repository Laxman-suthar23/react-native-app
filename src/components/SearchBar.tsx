import { Search } from "@/assets/images"
import React, { useEffect, useRef } from "react"
import { Animated, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

interface ISearchBar {
    placeholder?: string
    value?: string,
    onChangeText: (val: string) => void
}

const SearchBar = ({
    placeholder,
    value,
    onChangeText
}: ISearchBar) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.spring(scaleAnim, {
            toValue: isFocused ? 1.05 : 1,
            useNativeDriver: true,
            friction: 5,
        }).start();
    }, [isFocused]);

    return (
        <Animated.View style={[
            styles.searchWrapper,
            isFocused && styles.searchWrapperFocused,
            { transform: [{ scale: scaleAnim }] }
        ]}>
            <View style={[
                styles.iconWrapper,
                isFocused && styles.iconWrapperFocused
            ]}>
                <Search width={20} height={20} />
            </View>
            <TextInput
                placeholder={placeholder || "Search events..."}
                placeholderTextColor="#a0a0a0"
                value={value}
                onChangeText={onChangeText}
                style={styles.searchBox}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
            {value && value.length > 0 && (
                <TouchableOpacity
                    style={styles.clearButton}
                    onPress={() => onChangeText('')}
                    activeOpacity={0.7}
                >
                    <View style={styles.clearIconWrapper}>
                        <Text style={styles.clearIcon}>✕</Text>
                    </View>
                </TouchableOpacity>
            )}
        </Animated.View>
    )
}

export default SearchBar

const styles = StyleSheet.create({
    searchWrapper: {
        height: 56,
        borderRadius: 16,
        flexDirection: "row",
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        paddingHorizontal: 16,
        borderWidth: 1.5,
        borderColor: '#e9ecef',
    },
    searchWrapperFocused: {
        backgroundColor: '#ffffff',
        borderColor: '#4CAF50',
        shadowColor: '#4CAF50',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 6,
    },
    iconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    iconWrapperFocused: {
        backgroundColor: '#e8f5e9',
    },
    searchBox: {
        flex: 1,
        fontSize: 16,
        color: '#1a1a1a',
        fontWeight: '500',
    },
    clearButton: {
        marginLeft: 8,
    },
    clearIconWrapper: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#f1f3f5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    clearIcon: {
        fontSize: 16,
        color: '#868e96',
        fontWeight: '600',
    }
})