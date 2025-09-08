// app/HostelDetails.tsx
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const mockHostel = {
  location: {
    city: "Mumbai",
    area: "Andheri West",
    pincode: "400053",
  },
  media: [
    "https://picsum.photos/400/250?random=1",
    "https://picsum.photos/400/250?random=2",
  ],
  rooms: [
    { number: "101", floor: 1, capacity: 3 },
    { number: "102", floor: 1, capacity: 2 },
  ],
  pricing: {
    type: "Monthly",
    amount: 8000,
    note: "Includes electricity and water",
  },
  facilities: ["WiFi", "24/7 Security", "Laundry Service", "Parking"],
};

export default function HostelDetails() {
  const [hostel] = useState(mockHostel);
  const router = useRouter();

  if (!hostel) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>No Hostel Found</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            router.replace({ pathname: "/HostelOwnerHome", params: { mode: "new" } })
          }
        >
          <Text style={styles.addButtonText}>➕ Add New Hostel</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>🏠 Your Hostel Details</Text>

      {/* Hostel Images */}
      {hostel.media.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
          {hostel.media.map((img, idx) => (
            <Image key={idx} source={{ uri: img }} style={styles.hostelImage} />
          ))}
        </ScrollView>
      )}

      {/* Location */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Location</Text>
        <Text style={styles.item}>City: {hostel.location.city}</Text>
        <Text style={styles.item}>Area: {hostel.location.area}</Text>
        <Text style={styles.item}>Pincode: {hostel.location.pincode}</Text>
      </View>

      {/* Rooms */}
      {hostel.rooms.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🛏️ Room Details</Text>
          {hostel.rooms.map((room, idx) => (
            <Text key={idx} style={styles.item}>
              • Room {room.number} on Floor {room.floor} — {room.capacity} beds
            </Text>
          ))}
        </View>
      )}

      {/* Pricing */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💸 Pricing</Text>
        <Text style={styles.item}>
          Type: {hostel.pricing.type} — ₹{hostel.pricing.amount}
        </Text>
        {hostel.pricing.note ? (
          <Text style={styles.item}>Note: {hostel.pricing.note}</Text>
        ) : null}
      </View>

      {/* Facilities */}
      {hostel.facilities.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🛠️ Facilities / Amenities</Text>
          {hostel.facilities.map((fac, idx) => (
            <Text key={idx} style={styles.item}>
              • {fac}
            </Text>
          ))}
        </View>
      )}

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() =>
            router.replace({ pathname: "/HostelOwnerHome", params: { mode: "new" } })
          }
        >
          <Text style={styles.editButtonText}>✏️ Edit / Add New Hostel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f9fafb",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1f2937",
    marginBottom: 20,
    textAlign: "center",
  },
  imageScroll: {
    marginBottom: 20,
  },
  hostelImage: {
    width: 280,
    height: 180,
    borderRadius: 12,
    marginRight: 12,
  },
  section: {
    marginBottom: 20,
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#4f46e5",
  },
  item: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },
  addButton: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  buttonRow: {
    marginTop: 20,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#f59e0b",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
