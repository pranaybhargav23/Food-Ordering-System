import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Modal,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useCart } from "../../context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const Cart = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const cartArray = Object.values(cartItems);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  const handleDismiss = () => {
    setOrderPlaced(false);
    clearCart();
    router.navigate('/');
  };

  if (cartArray.length === 0 && !orderPlaced) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={80} color="#ccc" />
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySubtitle}>
          Add items from a restaurant to get started
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
    
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Cart</Text>
        <Text style={styles.headerSubtitle}>
          {totalItems} item{totalItems > 1 ? "s" : ""}
        </Text>
      </View>

      
      <FlatList
        data={cartArray}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 140 }}
        initialNumToRender={10}
        windowSize={10}
        maxToRenderPerBatch={10}
        removeClippedSubviews={true}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemCategory}>{item.category}</Text>
              <Text style={styles.itemPrice}>₹{item.price} each</Text>
            </View>

            <View style={styles.cardRight}>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => removeFromCart(item)}
                >
                  <Text style={styles.qtyBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyCount}>{item.qty}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => addToCart(item)}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.itemTotal}>₹{item.price * item.qty}</Text>
            </View>
          </View>
        )}
      />

      
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>₹{totalPrice}</Text>
        </View>
        <TouchableOpacity
          style={styles.placeOrderBtn}
          activeOpacity={0.85}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderText}>Place Order</Text>
        </TouchableOpacity>
      </View>

      
      <Modal
        visible={orderPlaced}
        transparent
        animationType="fade"
        onRequestClose={handleDismiss}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.checkCircle}>
              <Ionicons name="checkmark-circle" size={72} color="#28a745" />
            </View>
            <Text style={styles.modalTitle}>Order Placed! 🎉</Text>
            <Text style={styles.modalSubtitle}>
              Your order has been placed successfully. Thank you for ordering
              with Courtify!
            </Text>
            <TouchableOpacity
              style={styles.modalBtn}
              onPress={handleDismiss}
            >
              <Text style={styles.modalBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 32,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginTop: 16,
  },

  emptySubtitle: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
    textAlign: "center",
  },

  header: {
    padding: 16,
    paddingBottom: 8,
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1a1a1a",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
  },

  cardLeft: {
    flex: 1,
    marginRight: 12,
  },

  itemName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 3,
  },

  itemCategory: {
    fontSize: 12,
    color: "#aaa",
    marginBottom: 6,
  },

  itemPrice: {
    fontSize: 13,
    color: "#666",
  },

  cardRight: {
    alignItems: "center",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  qtyBtn: {
    backgroundColor: "#ff6600",
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  qtyBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 22,
  },

  qtyCount: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1a1a1a",
    minWidth: 20,
    textAlign: "center",
  },

  itemTotal: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#ff6600",
    marginTop: 6,
  },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  totalLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
  },

  totalValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff6600",
  },

  placeOrderBtn: {
    backgroundColor: "#28a745",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  placeOrderText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },

  modalCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 32,
    alignItems: "center",
    width: "100%",
    elevation: 10,
  },

  checkCircle: {
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 8,
  },

  modalSubtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
  },

  modalBtn: {
    backgroundColor: "#ff6600",
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 10,
  },

  modalBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});