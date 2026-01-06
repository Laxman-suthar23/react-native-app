import { Search } from "@/assets/images"
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native"
import React from "react"
interface ISearhBar {
    placeholder?: string
    value?: string,
    onChangeText: (val: string) => void
}
const SearchBar = ({
    placeholder,
    value,
    onChangeText
}: ISearhBar) => {
    return (
        <View style={styles.searchWrapper}>
            <TextInput placeholder={placeholder} value={value} onChangeText={onChangeText} style={styles.searchBox} />
            <TouchableOpacity style={styles.iconWrapper} >
                <Search width={25} height={25} />
            </TouchableOpacity>
        </View>
    )
}
export default SearchBar

const styles = StyleSheet.create({
    searchWrapper: {
        borderWidth: 0.5,
        height: 50,
        borderColor: '#e1e1e1',
        borderRadius: 8,
        flexDirection: "row",
        alignItems: 'center'
    },
    searchBox: {
        paddingHorizontal: 12,
        width: "90%"
    },
    iconWrapper: {
        width: "10%"
    },
})