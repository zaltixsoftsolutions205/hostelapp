import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function RoomDetails() {
  const router = useRouter();
  const [rooms, setRooms] = useState([{ id: 1 }]);

  const addRoom = () => {
    setRooms([...rooms, { id: rooms.length + 1 }]);
  };

  return (
    <View style={styles.container}>
      {/* Background shapes like PricingPage */}
      <View style={styles.roofShape} />
      <View style={styles.wallShape1} />
      <View style={styles.wallShape2} />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Back to Dashboard Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.push("/HostelOwnerHome")}
        >
          <View style={styles.backBtnInner}>
            <Icon name="arrow-left" size={18} color="#fff" />
            <Text style={styles.backText}>Back to Dashboard</Text>
          </View>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.icon}>🛏️</Text>
          <Text style={styles.title}>Enter Room Details</Text>
        </View>
        <Text style={styles.subtitle}>
          Add room types, capacity, and detailed descriptions
        </Text>

        {/* Room Forms */}
        {rooms.map((room, index) => (
          <View key={room.id} style={styles.card}>
            <Text style={styles.roomTitle}>Room #{index + 1}</Text>

            <View style={styles.inputRow}>
              <TextInput style={styles.input} placeholder="Floor" />
              <TextInput style={styles.input} placeholder="Room No. e.g., 101" />
            </View>

            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Capacity e.g., 4"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.input}
                placeholder="Occupied e.g., 2"
                keyboardType="numeric"
              />
              <TextInput
                style={[styles.input, styles.disabledInput]}
                value="0"
                editable={false}
              />
            </View>
          </View>
        ))}

        {/* Add Another Room */}
        <TouchableOpacity style={styles.addButton} onPress={addRoom}>
          <Text style={styles.addButtonText}>➕ Add Another Room</Text>
        </TouchableOpacity>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.saveBtn}
            onPress={() => alert("Rooms Saved ✅")}
          >
            <Text style={styles.saveText}>Save Rooms 🏠</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Container with soft wall-like background color
  container: {
    flex: 1,
    backgroundColor: "#f5f5f0",
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    alignItems: "center",
    zIndex: 2,
  },

  // Background shapes from PricingPage
  roofShape: {
    position: "absolute",
    top: -80,
    left: width / 2 - 100,
    width: 200,
    height: 200,
    backgroundColor: "#8B5E3C",
    transform: [{ rotate: "45deg" }],
    zIndex: 0,
    opacity: 0.15,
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

  // Back Button
  backBtn: {
    alignSelf: "flex-start",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 15,
  },
  backBtnInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#D9822B",
    borderRadius: 8,
  },
  backText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 5,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: {
    fontSize: width < 400 ? 24 : 32,
    marginRight: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#3E3E3E",
  },
  subtitle: {
    textAlign: "center",
    color: "#3E3E3E",
    marginBottom: 20,
    fontSize: 14,
    width: "90%",
  },

  // Cards for each room
  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  roomTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#3E3E3E",
  },

  inputRow: {
    flexDirection: width < 600 ? "column" : "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#8AB6A1",
    borderRadius: 10,
    padding: Platform.OS === "ios" ? 12 : 10,
    marginRight: width < 600 ? 0 : 12,
    marginBottom: width < 600 ? 12 : 0,
    fontSize: 14,
    backgroundColor: "#fff",
    color: "#3E3E3E",
  },
  disabledInput: {
    backgroundColor: "#f2f2f2",
    color: "#999",
  },

  addButton: {
    marginTop: 10,
  },
  addButtonText: {
    color: "#D9822B",
    fontSize: 18,
    fontWeight: "600",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    marginTop: 30,
    marginBottom: 40,
  },
  cancelBtn: {
    flex: 1,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  saveBtn: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: "#8AB6A1",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  saveText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});
