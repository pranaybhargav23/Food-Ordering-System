import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useCart } from "../context/CartContext";

export default function Menu({ route, navigation }) {
  const { menu, name } = route.params;
  const { addToCart, removeFromCart, getItemQty, totalItems, totalPrice } = useCart();
  const insets = useSafeAreaInsets();

  const categories = ["All", ...new Set(menu.map((item) => item.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredMenu =
    selectedCategory === "All"
      ? menu
      : menu.filter((item) => item.category === selectedCategory);

  return (
    <SafeAreaView style={styles.container}>
     
      <Text style={styles.header}>{name}</Text>

      
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        style={styles.categoryList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryPill,
              selectedCategory === item && styles.categoryPillActive,
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === item && styles.categoryTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

     
      <FlatList
        data={filteredMenu}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: totalItems > 0 ? 100 : 20, paddingHorizontal: 12 }}
        initialNumToRender={10}
        windowSize={10}
        renderItem={({ item }) => {
          const qty = getItemQty(item.id);
          return (
            <View style={styles.card}>
             
              <Image
                source={{ uri: item.image }}
                style={styles.itemImage}
                resizeMode="cover"
              />

              
              <View style={styles.cardBody}>
                <View style={styles.topRow}>
                  
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.category}</Text>
                  </View>
                </View>

                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>

                <View style={styles.bottomRow}>
                  {qty > 0 ? (
                    <View style={styles.qtyRow}>
                      <TouchableOpacity
                        style={styles.qtyBtn}
                        onPress={() => removeFromCart(item)}
                      >
                        <Text style={styles.qtyBtnText}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.qtyCount}>{qty}</Text>
                      <TouchableOpacity
                        style={styles.qtyBtn}
                        onPress={() => addToCart(item)}
                      >
                        <Text style={styles.qtyBtnText}>+</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.addBtn}
                      onPress={() => addToCart(item)}
                    >
                      <Text style={styles.addBtnText}>+ ADD</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          );
        }}
      />

    
      {totalItems > 0 && (
        <View style={[styles.cartBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <View>
            <Text style={styles.cartText}>
              {totalItems} item{totalItems > 1 ? "s" : ""}
            </Text>
            <Text style={styles.cartPrice}>₹{totalPrice}</Text>
          </View>
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => navigation.navigate("Cart")}
          >
            <Text style={styles.cartBtnText}>View Cart →</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  header: {
    fontSize: 24,
    fontWeight: "bold",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    color: "#1a1a1a",
  },

  categoryList: {
    paddingHorizontal: 12,
    marginBottom: 10,
    flexGrow: 0,
  },

  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#fff",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  categoryPillActive: {
    backgroundColor: "#ff6600",
    borderColor: "#ff6600",
  },

  categoryText: {
    fontSize: 13,
    color: "#555",
    fontWeight: "500",
  },

  categoryTextActive: {
    color: "#fff",
  },

  
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 14,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  itemImage: {
    width: "100%",
    height: 150,
  },

  cardBody: {
    padding: 12,
  },

  topRow: {
    marginBottom: 6,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#fff3e6",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },

  badgeText: {
    fontSize: 11,
    color: "#ff6600",
    fontWeight: "600",
  },

  itemName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
  },

  price: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#ff6600",
    marginBottom: 10,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },

  addBtn: {
    backgroundColor: "#ff6600",
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },

  addBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  qtyBtn: {
    backgroundColor: "#ff6600",
    width: 32,
    height: 32,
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

  cartBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#1a1a1a",
    paddingHorizontal: 20,
    paddingTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cartText: {
    color: "#aaa",
    fontSize: 12,
  },

  cartPrice: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  cartBtn: {
    backgroundColor: "#ff6600",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },

  cartBtnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});