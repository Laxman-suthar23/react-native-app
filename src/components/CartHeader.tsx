import { BackIcon, ShoppingBag } from "@/assets/images"
import { useRouter } from "expo-router"
import React from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

interface ICartHeader {
    pageName?: String,
    isBackButton?: boolean,
    isCartButton?: boolean
}


const CartHeader = ({
    pageName,
    isBackButton = false,
    isCartButton = false
}: ICartHeader) => {
    const route = useRouter()
    return (
        <View style={styles.container}>
            {
                isBackButton &&
                <TouchableOpacity style={styles.iconWrapper} onPress={(() => route.back())}>
                    <BackIcon width={25} height={25} />
                </TouchableOpacity>
            }
            <Text style={[styles.pageName, { width: isBackButton ? '80%' : '90%' }]}>
                {pageName}
            </Text>
            {
                isCartButton &&
                <TouchableOpacity style={styles.iconWrapper} onPress={(() => route.push("/cart"))}>
                    <ShoppingBag width={25} height={25} />
                </TouchableOpacity>
            }
        </View>
    )
}

export default CartHeader

const styles = StyleSheet.create({
    container: {
        height: 50,
        width: "100%",
        backgroundColor: "#f7f7f7",
        flexDirection: "row",
        alignItems: 'center',
        paddingHorizontal: 16
    },
    pageName: {
        width: "90%",
        textAlign: "left",
        fontSize: 18,
        color: "#000000"

    },
    iconWrapper: {
        width: "10%"
    }

})