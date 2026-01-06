import CartHeader from '@/src/components/CartHeader';
import { useCartViewModel } from '@/src/viewModel/CartViewModel';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartItem } from '../../components/CartItem';
import { style } from './style';

export const CartScreen = () => {
    const { cart, total, removeFromCart } = useCartViewModel();

    return (
        <SafeAreaView edges={['top']} style={style.container}>
            <CartHeader pageName={'Cart'} isBackButton={true} />
            <View style={style.pageView}>
                <FlatList
                    data={cart}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <CartItem item={item} onRemove={() => removeFromCart(item.id)} />
                    )}
                />
                <View style={{ padding: 10 }}>
                    <Text style={{ fontSize: 20 }}>Total: ₹{total}</Text>
                </View>
            </View>
        </SafeAreaView>
    );
};
