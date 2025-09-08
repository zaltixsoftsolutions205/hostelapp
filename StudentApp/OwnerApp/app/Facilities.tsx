import { useRouter } from "expo-router";
import { Wifi } from "lucide-react-native";
import React, { useState } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

interface Facility {
  id: string;
  name: string;
  category: string;
}

const { width } = Dimensions.get("window");

const FacilitiesScreen = () => {
  const router = useRouter();
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);

  const facilities: Facility[] = [
    { id: "single", name: "Single Room", category: "Room Type" },
    { id: "double", name: "Double Room", category: "Room Type" },
    { id: "triple", name: "Triple Room", category: "Room Type" },
    { id: "attached", name: "Attached Bathroom", category: "Bathroom" },
    { id: "common", name: "Common Bathroom", category: "Bathroom" },
    { id: "ac", name: "Air Conditioning", category: "Essential" },
    { id: "wifi", name: "Free WiFi", category: "Essential" },
    { id: "power-backup", name: "Power Backup", category: "Essential" },
    { id: "cctv", name: "CCTV Security", category: "Essential" },
    { id: "ro-water", name: "RO Water", category: "Essential" },
    { id: "cleaning", name: "Daily Cleaning", category: "Essential" },
    { id: "lift", name: "Elevator/Lift", category: "Building" },
    { id: "parking", name: "Parking Space", category: "Building" },
    { id: "dining", name: "Dining Hall", category: "Building" },
    { id: "laundry", name: "Laundry Service", category: "Building" },
    { id: "library", name: "Study Room/Library", category: "Building" },
    { id: "veg", name: "Vegetarian Meals", category: "Food" },
    { id: "non-veg", name: "Non-Vegetarian Meals", category: "Food" },
    { id: "breakfast", name: "Breakfast", category: "Food" },
    { id: "lunch", name: "Lunch", category: "Food" },
    { id: "dinner", name: "Dinner", category: "Food" },
    { id: "tea-coffee", name: "Tea/Coffee", category: "Food" },
    { id: "geyser", name: "Geyser/Hot Water", category: "Room" },
    { id: "inverter", name: "Inverter", category: "Room" },
    { id: "heater", name: "Room Heater", category: "Room" },
  ];

  const categories = [...new Set(facilities.map((f) => f.category))];

  const toggleFacility = (facilityId: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(facilityId)
        ? prev.filter((id) => id !== facilityId)
        : [...prev, facilityId]
    );
  };

  const handleSubmit = () => {
    if (selectedFacilities.length === 0) {
      Toast.show({
        type: "error",
        text1: "No Facilities Selected ⚠️",
        text2: "Please select at least one facility.",
      });
      return;
    }

    Toast.show({
      type: "success",
      text1: "Facilities Saved ✅",
      text2: `Selected ${selectedFacilities.length} facilities.`,
    });

    router.push("/HostelDetails");
  };

  return (
    <View style={styles.container}>
      {/* Background Shapes */}
      <View style={styles.roofShape} />
      <View style={styles.wallShape1} />
      <View style={styles.wallShape2} />

      {/* Back to Dashboard */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("/HostelOwnerHome")}
      >
        <Text style={styles.backButtonText}>← Back to Dashboard</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconWrapper}>
            <Wifi size={30} color="#D9822B" />
          </View>
          <Text style={styles.title}>🛠️ Facilities & Amenities</Text>
          <Text style={styles.subtitle}>
            Select available facilities and add custom amenities
          </Text>
        </View>

        {/* Facilities grouped by category */}
        {categories.map((category) => (
          <View key={category} style={styles.card}>
            <Text style={styles.cardTitle}>{category}</Text>
            <View style={styles.optionsGrid}>
              {facilities
                .filter((facility) => facility.category === category)
                .map((facility) => (
                  <TouchableOpacity
                    key={facility.id}
                    style={[
                      styles.option,
                      selectedFacilities.includes(facility.id) &&
                        styles.optionSelected,
                    ]}
                    onPress={() => toggleFacility(facility.id)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selectedFacilities.includes(facility.id) &&
                          styles.optionTextSelected,
                      ]}
                    >
                      {facility.name}
                    </Text>
                  </TouchableOpacity>
                ))}
            </View>
          </View>
        ))}

        {/* Selected Facilities */}
        {selectedFacilities.length > 0 && (
          <View style={styles.selectedCard}>
            <Text style={styles.selectedTitle}>
              Selected Facilities ({selectedFacilities.length})
            </Text>
            <View style={styles.selectedTags}>
              {facilities
                .filter((f) => selectedFacilities.includes(f.id))
                .map((facility) => (
                  <View key={facility.id} style={styles.tag}>
                    <Text style={styles.tagText}>{facility.name}</Text>
                  </View>
                ))}
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonsRow}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.push("/HostelOwnerHome")}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSubmit}
          >
            <Text style={styles.saveText}>Save Facilities 🛠️</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Toast />
    </View>
  );
};

export default FacilitiesScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f0" },
  scrollContent: { padding: 16, paddingBottom: 40 },

  // Background Shapes
  roofShape: {
    position: "absolute",
    top: -80,
    left: width / 2 - 100,
    width: 200,
    height: 200,
    backgroundColor: "#8B5E3C",
    transform: [{ rotate: "45deg" }],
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
  },
  wallShape2: {
    position: "absolute",
    width: width * 0.7,
    height: 120,
    backgroundColor: "#D9822B",
    bottom: 0,
    right: 0,
    opacity: 0.06,
  },

  // Back Button
  backButton: {
    position: "absolute",
    top: 40,
    left: 16,
    backgroundColor: "#D9822B",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    zIndex: 10,
  },
  backButtonText: { color: "#fff", fontWeight: "600", fontSize: 14 },

  // Header
  header: { alignItems: "center", marginBottom: 24, marginTop: 80 },
  iconWrapper: {
    backgroundColor: "rgba(217,130,43,0.1)",
    borderRadius: 50,
    padding: 12,
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#111" },
  subtitle: { fontSize: 14, color: "#6b7280", textAlign: "center" },

  // Cards
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 12 },
  optionsGrid: { flexDirection: "row", flexWrap: "wrap" },

  // Facility option
  option: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 4,
    backgroundColor: "#fff",
  },
  optionSelected: { backgroundColor: "#D9822B", borderColor: "#D9822B" },
  optionText: { fontSize: 14, color: "#3E3E3E" },
  optionTextSelected: { color: "#fff" },

  // Selected Facilities
  selectedCard: {
    backgroundColor: "rgba(138,182,161,0.1)",
    borderRadius: 12,
    padding: 12,
    marginTop: 10,
  },
  selectedTitle: { fontSize: 15, fontWeight: "600", marginBottom: 8 },
  selectedTags: { flexDirection: "row", flexWrap: "wrap" },
  tag: {
    backgroundColor: "rgba(217,130,43,0.15)",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 16,
    margin: 4,
  },
  tagText: { fontSize: 12, color: "#D9822B" },

  // Buttons
  buttonsRow: { flexDirection: "row", marginTop: 24, gap: 10 },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButton: { backgroundColor: "#e5e7eb" },
  cancelText: { color: "#374151", fontWeight: "600" },
  saveButton: { backgroundColor: "#8AB6A1" },
  saveText: { color: "#fff", fontWeight: "600" },
});
