// PricingPage.tsx
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

const { width, height } = Dimensions.get("window");

export default function PricingPage() {
  const router = useRouter();

  const [pricingType, setPricingType] = useState<"Daily" | "Monthly">("Daily");
  const [dailyPrice, setDailyPrice] = useState(700);
  const [monthlyPrice, setMonthlyPrice] = useState(20000);
  const [description, setDescription] = useState("");

  const price = pricingType === "Daily" ? dailyPrice : monthlyPrice;

  const handleSave = () => {
    Toast.show({
      type: "success",
      text1: "Pricing Saved ✅",
      text2: `${pricingType}: ₹${price}`,
    });
  };

  return (
    <View style={styles.container}>
      {/* Background Shapes */}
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

        {/* Title */}
        <Text style={styles.title}>Set Hostel Pricing</Text>
        <Text style={styles.subtitle}>
          Choose daily or monthly pricing and adjust values easily 💰
        </Text>

        {/* Card */}
        <View style={styles.card}>
          {/* Pricing Type Selection */}
          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[styles.typeButton, pricingType === "Daily" && styles.activeType]}
              onPress={() => setPricingType("Daily")}
            >
              <Text
                style={[
                  styles.typeText,
                  pricingType === "Daily" && styles.activeText,
                ]}
              >
                Daily Rate
              </Text>
              <Text style={styles.subText}>Per day pricing</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.typeButton, pricingType === "Monthly" && styles.activeType]}
              onPress={() => setPricingType("Monthly")}
            >
              <Text
                style={[
                  styles.typeText,
                  pricingType === "Monthly" && styles.activeText,
                ]}
              >
                Monthly Rate
              </Text>
              <Text style={styles.subText}>Per month pricing</Text>
            </TouchableOpacity>
          </View>

          {/* Price Slider */}
          <Text style={styles.priceLabel}>{pricingType} Price</Text>
          <Text style={styles.priceValue}>₹{price}</Text>
          <Slider
            style={{ width: "100%", height: 40 }}
            minimumValue={pricingType === "Daily" ? 150 : 3000}
            maximumValue={pricingType === "Daily" ? 1000 : 20000}
            step={pricingType === "Daily" ? 50 : 500}
            value={price}
            minimumTrackTintColor="#8AB6A1"
            maximumTrackTintColor="#ccc"
            thumbTintColor="#8AB6A1"
            onValueChange={(val) =>
              pricingType === "Daily" ? setDailyPrice(val) : setMonthlyPrice(val)
            }
          />

          {/* Description */}
          <TextInput
            style={styles.input}
            placeholder="Add any additional pricing details or terms..."
            placeholderTextColor="#999"
            value={description}
            onChangeText={setDescription}
            multiline
          />

          {/* Summary */}
          <View style={styles.summaryBox}>
            <Text style={styles.summaryTitle}>Pricing Summary</Text>
            <Text style={styles.summaryText}>Type: {pricingType}</Text>
            <Text style={styles.summaryText}>Rate: ₹{price}</Text>
          </View>

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => router.back()}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Save Pricing 🔥</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Toast />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f0" },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: "center",
  },

  // Background Shapes
  roofShape: {
    position: "absolute",
    top: -80,
    left: width / 2 - 100,
    width: 200,
    height: 200,
    backgroundColor: "#8B5E3C",
    transform: [{ rotate: "45deg" }],
    opacity: 0.12,
  },
  wallShape1: {
    position: "absolute",
    width: width,
    height: 100,
    backgroundColor: "#8AB6A1",
    top: 0,
    left: 0,
    opacity: 0.08,
  },
  wallShape2: {
    position: "absolute",
    width: width * 0.6,
    height: 120,
    backgroundColor: "#D9822B",
    bottom: 0,
    right: 0,
    opacity: 0.06,
  },

  backBtn: {
    marginTop: height * 0.06,
    alignSelf: "flex-start",
    borderRadius: 10,
  },
  backBtnInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#D9822B",
    borderRadius: 8,
  },
  backText: { color: "#fff", fontSize: 14, fontWeight: "600", marginLeft: 5 },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#3E3E3E",
    marginTop: 15,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#3E3E3E",
    marginTop: 6,
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#ffffffee",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 6,
  },

  typeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 5,
    alignItems: "center",
  },
  activeType: {
    borderColor: "#8AB6A1",
    backgroundColor: "#eaf8f5",
  },
  typeText: { fontSize: 16, fontWeight: "600", color: "#3E3E3E" },
  activeText: { color: "#8AB6A1" },
  subText: { fontSize: 12, color: "#666" },

  priceLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    color: "#3E3E3E",
  },
  priceValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#8AB6A1",
    marginBottom: 10,
  },

  input: {
    width: "100%",
    height: 80,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginTop: 15,
    backgroundColor: "#f9f9f9",
    color: "#3E3E3E",
  },

  summaryBox: {
    width: "100%",
    backgroundColor: "#f0f9f6",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  summaryTitle: { fontSize: 16, fontWeight: "700", marginBottom: 5 },
  summaryText: { fontSize: 14, color: "#3E3E3E" },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
  },
  cancelBtn: {
    flex: 1,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelText: { fontSize: 16, fontWeight: "600", color: "#333" },
  saveBtn: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: "#8AB6A1",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  saveText: { fontSize: 16, fontWeight: "600", color: "#fff" },
});
