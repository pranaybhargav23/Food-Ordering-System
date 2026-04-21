import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { restaurants } from "../../data/restaurantData";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Courtify 🍽️</Text>

      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        initialNumToRender={5}
        windowSize={5}
        maxToRenderPerBatch={5}
        removeClippedSubviews={true}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() =>
              router.push({
                pathname: "/menu",
                params: {
                  menu: JSON.stringify(item.menu),
                  name: item.name,
                },
              })
            }
          >
           
            <Image source={{ uri: item.image }} style={styles.image} />

            
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>⭐ {item.rating}</Text>
            </View>

            
            <View style={styles.cardBody}>
              <View style={styles.row}>
                <Text style={styles.title}>{item.name}</Text>
                <View style={styles.timePill}>
                  <Text style={styles.timeText}>⏱ {item.deliveryTime}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.button}
                activeOpacity={0.8}
                onPress={() =>
                  router.push({
                    pathname: "/menu",
                    params: {
                      menu: JSON.stringify(item.menu),
                      name: item.name,
                    },
                  })
                }
              >
                <Text style={styles.buttonText}>View Menu →</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#f0f0f0",
  },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 16,
    color: "#1a1a1a",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginVertical: 8,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  image: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
  },

  ratingBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },

  ratingText: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#1a1a1a",
  },

  cardBody: {
    padding: 14,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
  },

  timePill: {
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },

  timeText: {
    fontSize: 12,
    color: "#555",
    fontWeight: "500",
  },

  divider: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 12,
  },

  button: {
    backgroundColor: "#ff6600",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});