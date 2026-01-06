import CartHeader from '@/src/components/CartHeader';
import { useCartViewModel } from '@/src/viewModel/CartViewModel';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartItem } from '../../components/CartItem';
import { style } from './style';

export const CartScreen = () => {
    const router = useRouter();
    const { cart, total, removeFromCart } = useCartViewModel();

    const EmptyCart = () => (
        <View style={style.emptyContainer}>
            <Text style={style.emptyIcon}>🛒</Text>
            <Text style={style.emptyTitle}>Your cart is empty</Text>
            <Text style={style.emptySubtitle}>Add items to get started</Text>

            <TouchableOpacity
                style={style.bookEventsButton}
                activeOpacity={0.8}
                onPress={() => router.push('/')}
            >
                <Text style={style.bookEventsButtonText}>
                    Book Events
                </Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView edges={['top']} style={style.container}>
            <CartHeader pageName={'Cart'} isBackButton={true} />
            <View style={style.pageView}>
                {cart.length === 0 ? (
                    <EmptyCart />
                ) : (
                    <>
                        <FlatList
                            data={cart}
                            keyExtractor={item => item.id}
                            renderItem={({ item }) => (
                                <CartItem item={item} onRemove={() => removeFromCart(item.id)} />
                            )}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={style.listContent}
                        />
                        <View style={style.totalContainer}>
                            <View style={style.totalRow}>
                                <Text style={style.totalLabel}>Subtotal</Text>
                                <Text style={style.totalAmount}>₹{total}</Text>
                            </View>

                            <TouchableOpacity
                                style={style.checkoutButton}
                                activeOpacity={0.8}
                            >
                                <Text style={style.checkoutButtonText}>
                                    Proceed to Checkout
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={style.bookMoreButton}
                                activeOpacity={0.8}
                                onPress={() => router.push('/')}
                            >
                                <Text style={style.bookMoreButtonText}>
                                    Book More Events
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </>
                )}
            </View>
        </SafeAreaView>
    );
};