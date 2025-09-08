// src/screens/BookingForm.tsx
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import * as DocumentPicker from "expo-document-picker";
import * as IntentLauncher from "expo-intent-launcher";
import * as Linking from "expo-linking";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const { width } = Dimensions.get("window");

export default function BookingForm() {
  const router = useRouter();
  const { hostelName, sharingType } = useLocalSearchParams();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [aadhaarFiles, setAadhaarFiles] = useState<any[]>([]);
  const [roomSharing, setRoomSharing] = useState(sharingType || "");
  const [duration, setDuration] = useState("Monthly");

  // Aadhaar Upload
  const handleUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "image/*",
        ],
        multiple: true,
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const newFiles = result.assets.map((file) => ({
          uri: file.uri,
          name: file.name,
          mimeType: file.mimeType || "application/octet-stream",
        }));
        setAadhaarFiles((prev) => [...prev, ...newFiles]);
        Toast.show({
          type: "success",
          text1: "File(s) Uploaded",
          text2: newFiles.map((f) => f.name).join(", "),
        });
      }
    } catch (err) {
      Toast.show({ type: "error", text1: "Error", text2: "Failed to select file" });
    }
  };

  // Open uploaded file
  const openFile = async (file: any) => {
    if (file.mimeType.startsWith("image/") || file.mimeType === "application/pdf") {
      Linking.openURL(file.uri);
    } else {
      try {
        await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
          data: file.uri,
          type: file.mimeType,
        });
      } catch (e) {
        Toast.show({ type: "error", text1: "Cannot open file", text2: "Open manually from downloads" });
      }
    }
  };

  // Validation
  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validateForm = () => {
    if (!fullName || fullName.trim().length < 3) {
      Toast.show({ type: "error", text1: "Invalid Name", text2: "Enter at least 3 characters" });
      return false;
    }
    if (!/^\d{10}$/.test(mobile)) {
      Toast.show({ type: "error", text1: "Invalid Mobile", text2: "Enter a valid 10-digit number" });
      return false;
    }
    if (!validateEmail(email)) {
      Toast.show({ type: "error", text1: "Invalid Email", text2: "Enter a valid email address" });
      return false;
    }
    if (!/^\d{12}$/.test(aadhaarNumber)) {
      Toast.show({ type: "error", text1: "Invalid Aadhaar", text2: "Must be 12 digits" });
      return false;
    }
    if (aadhaarFiles.length === 0) {
      Toast.show({ type: "error", text1: "Missing Aadhaar File", text2: "Please upload Aadhaar file" });
      return false;
    }
    if (!roomSharing) {
      Toast.show({ type: "error", text1: "Room Sharing Required", text2: "Please select a sharing type" });
      return false;
    }
    if (!duration) {
      Toast.show({ type: "error", text1: "Duration Required", text2: "Please select duration" });
      return false;
    }
    return true;
  };

  const handleConfirm = () => {
    if (!validateForm()) return;
    Toast.show({ type: "success", text1: "Booking Confirmed 🎉", text2: `Proceed to payment for ${hostelName}` });
    setTimeout(() => {
      router.push({
        pathname: "/PaymentMethod",
        params: {
          hostelName,
          fullName,
          mobile,
          email,
          aadhaarNumber,
          aadhaarFiles: JSON.stringify(aadhaarFiles.map((f) => f.name)),
          roomSharing,
          duration,
        },
      });
    }, 800);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f9fafb" }}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#5c3a12" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Hostel</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.subTitle}>
          Booking for: <Text style={{ color: "#2563eb" }}>{hostelName}</Text>
        </Text>

        {/* Form Card */}
        <View style={styles.card}>
          {/* Full Name */}
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={fullName}
            onChangeText={setFullName}
          />

          {/* Mobile */}
          <Text style={styles.label}>Mobile Number *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter 10-digit mobile"
            keyboardType="numeric"
            maxLength={10}
            value={mobile}
            onChangeText={setMobile}
          />

          {/* Email */}
          <Text style={styles.label}>Email Address *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          {/* Room Sharing */}
          <Text style={styles.label}>Room Sharing Preference *</Text>
          <View style={styles.pickerWrapper}>
            <Picker selectedValue={roomSharing} onValueChange={(value) => setRoomSharing(value)}>
              <Picker.Item label="Select Sharing" value="" />
              <Picker.Item label="1 Sharing" value="1 Sharing" />
              <Picker.Item label="2 Sharing" value="2 Sharing" />
              <Picker.Item label="3 Sharing" value="3 Sharing" />
              <Picker.Item label="4 Sharing" value="4 Sharing" />
            </Picker>
          </View>

          {/* Duration */}
          <Text style={styles.label}>Duration of Stay *</Text>
          <View style={styles.radioGroup}>
            {["Monthly", "Daily"].map((option) => (
              <TouchableOpacity key={option} style={styles.radioOption} onPress={() => setDuration(option)}>
                <View style={styles.radioCircle}>{duration === option && <View style={styles.radioSelected} />}</View>
                <Text style={styles.radioLabel}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Aadhaar */}
          <Text style={styles.label}>Aadhaar Number *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your 12-digit Aadhaar number"
            keyboardType="numeric"
            maxLength={12}
            value={aadhaarNumber}
            onChangeText={setAadhaarNumber}
          />

          {/* Aadhaar Upload */}
          <Text style={styles.label}>Upload Aadhaar Card (PDF/DOC/JPG)</Text>
          <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload}>
            <Text style={{ color: "#2563eb" }}>📂 Upload File</Text>
          </TouchableOpacity>

          {/* File Previews */}
          {aadhaarFiles.length > 0 &&
            aadhaarFiles.map((file, idx) => (
              <View key={idx} style={styles.filePreview}>
                <TouchableOpacity style={{ flexDirection: "row", alignItems: "center", flex: 1 }} onPress={() => openFile(file)}>
                  {file.mimeType.startsWith("image/") ? (
                    <Image source={{ uri: file.uri }} style={styles.previewImage} />
                  ) : (
                    <Ionicons name="document-text" size={24} color="#000" />
                  )}
                  <Text style={{ marginLeft: 8 }} numberOfLines={1}>{file.name}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setAadhaarFiles((prev) => prev.filter((_, i) => i !== idx))}>
                  <Text style={{ color: "red", fontSize: 14, marginLeft: 10 }}>❌</Text>
                </TouchableOpacity>
              </View>
            ))}

          {/* Confirm Button */}
          <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
            <Text style={styles.confirmText}>💳 Confirm & Pay</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.note}>
          Booking will be sent to hostel owner for approval. Confirmation status will be visible in Bookings tab.
        </Text>
      </ScrollView>

      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, marginTop: 10, marginBottom: 16 },
  backButton: { padding: 6, borderRadius: 8 },
  headerTitle: { fontSize: 20, fontWeight: "700", textAlign: "center" },
  container: { paddingHorizontal: 16, paddingBottom: 40 },
  subTitle: { fontSize: 16, marginBottom: 15 },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 5, elevation: 2 },
  label: { fontSize: 14, fontWeight: "600", marginTop: 12, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 12, padding: 12, fontSize: 14, marginBottom: 10, backgroundColor: "#fff", color: "#000" },
  pickerWrapper: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 12, marginBottom: 12, backgroundColor: "#fff" },
  radioGroup: { marginVertical: 10 },
  radioOption: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  radioCircle: { height: 20, width: 20, borderRadius: 10, borderWidth: 2, borderColor: "#2563eb", alignItems: "center", justifyContent: "center", marginRight: 10 },
  radioSelected: { height: 10, width: 10, borderRadius: 5, backgroundColor: "#2563eb" },
  radioLabel: { fontSize: 14 },
  uploadBtn: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 12, padding: 12, alignItems: "center", backgroundColor: "#f1f5f9", marginBottom: 10 },
  filePreview: { flexDirection: "row", alignItems: "center", marginBottom: 8, justifyContent: "space-between" },
  previewImage: { width: 50, height: 50, borderRadius: 6 },
  confirmBtn: { backgroundColor: "#f6982dff", paddingVertical: 14, borderRadius: 12, alignItems: "center", marginTop: 20 },
  confirmText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  note: { fontSize: 12, marginTop: 10, color: "#475569" },
});
