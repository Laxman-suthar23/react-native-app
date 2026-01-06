import { BackIcon, ShoppingBag } from "@/assets/images"
import { LinearGradient } from 'expo-linear-gradient'
import { useRouter } from "expo-router"
import React from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

interface ICartHeader {
    pageName?: string,
    isBackButton?: boolean,
    isCartButton?: boolean,
    cartItemCount?: number
}

const CartHeader = ({
    pageName,
    isBackButton = false,
    isCartButton = false,
    cartItemCount = 0
}: ICartHeader) => {
    const route = useRouter()

    return (
        <LinearGradient
            colors={['#ffffff', '#f8f9fa']}
            style={styles.container}
        >
            <View style={styles.leftSection}>
                {isBackButton && (
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => route.back()}
                        activeOpacity={0.7}
                    >
                        <View style={styles.iconWrapper}>
                            <BackIcon width={22} height={22} />
                        </View>
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.centerSection}>
                <Text style={styles.pageName} numberOfLines={1}>
                    {pageName || "Events"}
                </Text>
            </View>

            <View style={styles.rightSection}>
                {isCartButton && (
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => route.push("/cart")}
                        activeOpacity={0.7}
                    >
                        <View style={styles.cartIconWrapper}>
                            <ShoppingBag width={24} height={24} />
                            {cartItemCount > 0 && (
                                <LinearGradient
                                    colors={['#ff3b30', '#ff6b58']}
                                    style={styles.badge}
                                >
                                    <Text style={styles.badgeText}>
                                        {cartItemCount > 9 ? '9+' : cartItemCount}
                                    </Text>
                                </LinearGradient>
                            )}
                        </View>
                    </TouchableOpacity>
                )}
            </View>
        </LinearGradient>
    )
}

export default CartHeader

const styles = StyleSheet.create({
    container: {
        height: 60,
        width: "100%",
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    leftSection: {
        width: 44,
        alignItems: 'flex-start',
    },
    centerSection: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    rightSection: {
        width: 44,
        alignItems: 'flex-end',
    },
    pageName: {
        fontSize: 20,
        fontWeight: '700',
        color: "#1a1a1a",
        letterSpacing: 0.5,
    },
    iconButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cartIconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    badge: {
        position: 'absolute',
        top: 2,
        right: 2,
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 5,
        borderWidth: 2,
        borderColor: '#ffffff',
    },
    badgeText: {
        color: '#ffffff',
        fontSize: 11,
        fontWeight: '700',
    },
})