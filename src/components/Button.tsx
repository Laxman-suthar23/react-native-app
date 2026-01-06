import React from "react"
import { StyleSheet, TouchableOpacity,Text } from "react-native"

interface IButton {
    title: string,
    onPress: () => void
}

const Button = ({
    title,
    onPress
}: IButton) => {
    return (
        <TouchableOpacity onPress={onPress} style={styles.container}>
            <Text style={styles.textStyle}>
                {title}
            </Text>
        </TouchableOpacity>
    )
}
export default Button

const styles = StyleSheet.create({
    container: {
        height: 50,
        borderWidth: 1,
        borderColor: "#000000",
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center'
    },
    textStyle: {
        fontSize: 18,
        color: '#000000'
    }
})