import { StyleSheet, Text, TouchableOpacity } from "react-native"
import React from "react"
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
    return (
        <TouchableOpacity onPress={() => onPress(title)} style={isSelected ? style.isSelected : style.container}>
            <Text style={isSelected ? style.selectedTitle : style.title}>{title}</Text>
        </TouchableOpacity>
    )
}

export default Category;

const style = StyleSheet.create({
    container: {
        padding: 10,
        borderWidth: 0.5,
        borderColor: '#c1c1c1',
        borderRadius: 20,
        width: 120,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        height: 40

    },
    isSelected: {
        padding: 10,
        borderWidth: 0.5,
        borderColor: '#000000',
        borderRadius: 20,
        width: 120,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        height: 40,
        backgroundColor: '#000'
    },
    title: {
        fontSize: 14,
        color: '#000000',
    },
    selectedTitle: {
        fontSize: 14,
        color: '#FFF'
    }
})