// app/EnterHostelLocation.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Location from "expo-location";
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

const { height, width } = Dimensions.get("window");

export default function EnterHostelLocation() {
  const router = useRouter();

  const [form, setForm] = useState({
    address: "",
    street: "",
    nearby: "",
    area: "",
    city: "",
    pinCode: "",
  });

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const detectLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Toast.show({
        type: "error",
        text1: "Permission Denied",
        text2: "Enable location permissions to detect automatically.",
      });
      return;
    }
    let location = await Location.getCurrentPositionAsync({});
    let coords = `${location.coords.latitude}, ${location.coords.longitude}`;
    Toast.show({
      type: "success",
      text1: "Location Detected",
      text2: coords,
    });
  };

  const handleSubmit = () => {
    if (!form.address || !form.city || !form.pinCode) {
      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please fill all required details.",
      });
      return;
    }
    Toast.show({
      type: "success",
      text1: "Location Saved",
      text2: "Your hostel location has been saved successfully!",
    });
  };

  const fields = [
    { key: "address", label: "Address" },
    { key: "street", label: "Street" },
    { key: "nearby", label: "Nearby Landmark" },
    { key: "area", label: "Area" },
    { key: "city", label: "City" },
    { key: "pinCode", label: "Pin Code" },
  ];

  return (
    <View style={styles.container}>
      {/* Home-style background shapes */}
      <View style={styles.roofShape} />
      <View style={styles.wallShape1} />
      <View style={styles.wallShape2} />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Back to Dashboard */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.push("/HostelOwnerHome")}
        >
          <View style={styles.backBtnInner}>
            <MaterialCommunityIcons name="arrow-left" size={18} color="#fff" />
            <Text style={styles.backText}>Back to Dashboard</Text>
          </View>
        </TouchableOpacity>

        {/* Header Section */}
        <View style={styles.header}>
          <MaterialCommunityIcons name="home-map-marker" size={40} color="#3E3E3E" />
          <Text style={styles.title}>Enter Hostel Location</Text>
          <Text style={styles.subtitle}>
            Fill in your hostel details or detect automatically 📍
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.detectBtn} onPress={detectLocation}>
            <MaterialCommunityIcons name="crosshairs-gps" size={20} color="#fff" />
            <Text style={styles.detectText}>Detect Location Automatically</Text>
          </TouchableOpacity>

          {fields.map((field) => (
            <View key={field.key} style={styles.inputWrapper}>
              <Text style={styles.label}>{field.label}</Text>
              <TextInput
                style={styles.input}
                placeholder={field.label}
                value={form[field.key as keyof typeof form]}
                onChangeText={(text) => handleChange(field.key, text)}
                keyboardType={field.key === "pinCode" ? "numeric" : "default"}
                placeholderTextColor="#999"
              />
            </View>
          ))}

          <TouchableOpacity onPress={handleSubmit} style={styles.saveBtnWrapper}>
            <View style={styles.saveBtn}>
              <Text style={styles.saveText}>Save Location</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Toast />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f0", // soft home background
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: "center",
    zIndex: 2,
  },

  // Background Shapes (Home-Like)
  roofShape: {
    position: "absolute",
    top: -80,
    left: width / 2 - 100,
    width: 200,
    height: 200,
    backgroundColor: "#8B5E3C", // brown
    transform: [{ rotate: "45deg" }],
    zIndex: 0,
    opacity: 0.12,
  },
  wallShape1: {
    position: "absolute",
    width: width,
    height: 100,
    backgroundColor: "#8AB6A1", // sage green
    top: 0,
    left: 0,
    opacity: 0.08,
    zIndex: 0,
  },
  wallShape2: {
    position: "absolute",
    width: width * 0.6,
    height: 120,
    backgroundColor: "#D9822B", // warm orange
    bottom: 0,
    right: 0,
    opacity: 0.06,
    zIndex: 0,
  },

  backBtn: {
    marginTop: height * 0.06,
    alignSelf: "flex-start",
    borderRadius: 10,
    overflow: "hidden",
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
    marginLeft: 4,
  },
  header: {
    alignItems: "center",
    marginBottom: 25,
    marginTop: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#3E3E3E",
    marginTop: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#3E3E3E",
    marginTop: 6,
    textAlign: "center",
  },
  card: {
    width: "100%",
    maxWidth: 500,
    backgroundColor: "#ffffffee",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 6,
  },
  detectBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#8AB6A1",
    padding: 12,
    borderRadius: 12,
    justifyContent: "center",
    marginBottom: 20,
  },
  detectText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 8,
  },
  inputWrapper: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#3E3E3E",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#f9f9f9",
    padding: 14,
    borderRadius: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    color: "#3E3E3E",
  },
  saveBtnWrapper: {
    marginTop: 20,
    borderRadius: 14,
    overflow: "hidden",
  },
  saveBtn: {
    padding: 15,
    alignItems: "center",
    backgroundColor: "#8AB6A1",
    borderRadius: 12,
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
