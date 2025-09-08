import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function HostelOwnerLogin() {
  const handleLogin = () => {
    router.push("/OwnerRegister"); // 👉 navigate to HostelOwnerHome page
  };

  return (
    <View style={styles.container}>
      {/* Decorative background shapes */}
      <View style={styles.roofShape} />
      <View style={styles.wallShape1} />
      <View style={styles.wallShape2} />

      <View style={styles.content}>
        <Text style={styles.title}>✨ Hostel Owner Portal ✨</Text>

        <Pressable
          onPress={handleLogin}
          style={({ pressed }) => [
            styles.card,
            styles.hostelCard,
            pressed && styles.pressedCard,
          ]}
        >
          <View style={styles.cardContent}>
            <Text style={styles.cardEmoji}>🏠</Text>
            <Text style={styles.cardText}>Login as Hostel Owner</Text>
            <Text style={styles.cardSubText}>
              Access and manage your hostel account
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f0",
    alignItems: "center",
    justifyContent: "center", // ✅ centers the card vertically
    paddingTop: 0,
  },

  roofShape: {
    position: "absolute",
    top: -80,
    left: width / 2 - 100,
    width: 200,
    height: 200,
    backgroundColor: "#8B5E3C",
    transform: [{ rotate: "45deg" }],
    opacity: 0.15,
    zIndex: 0,
  },
  wallShape1: {
    position: "absolute",
    width: width,
    height: 120,
    backgroundColor: "#8AB6A1",
    top: 0,
    left: 0,
    opacity: 0.08,
    zIndex: 0,
  },
  wallShape2: {
    position: "absolute",
    width: width * 0.7,
    height: 120,
    backgroundColor: "#D9822B",
    bottom: 0,
    right: 0,
    opacity: 0.06,
    zIndex: 0,
  },

  content: {
    width: "100%",
    paddingHorizontal: 24,
    alignItems: "center",
    zIndex: 2,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#3E3E3E",
    marginBottom: 40,
  },

  card: {
    width: "90%",
    borderRadius: 20,
    paddingVertical: 35,
    paddingHorizontal: 25,
    marginVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },

  hostelCard: {
    backgroundColor: "#A7D8DE", // soft blue for hostel owner login
  },

  pressedCard: {
    opacity: 0.85,
  },

  cardContent: {
    alignItems: "center",
  },

  cardEmoji: {
    fontSize: 50,
    marginBottom: 14,
  },

  cardText: {
    fontSize: 22,
    fontWeight: "600",
    color: "#3E3E3E",
    marginBottom: 6,
  },

  cardSubText: {
    fontSize: 14,
    color: "#333",
    textAlign: "center",
  },
});
