import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

export default function PaymentMethod() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const {
    hostelName,
    fullName,
    mobile,
    email,
    aadhaarName,
    roomSharing,
    duration,
  } = params;

  const [paymentDone, setPaymentDone] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const paymentMethods = [
    { name: "Razorpay", icon: "💳" },
    { name: "PayPal", icon: "🅿️" },
    { name: "Google Pay", icon: "🟢" },
    { name: "PhonePe", icon: "📱" },
    { name: "UPI", icon: "💰" },
  ];

  // Simulate payment gateway
  const handlePay500 = () => {
    if (!selectedMethod) {
      Toast.show({
        type: "error",
        text1: "Select a payment method first",
      });
      return;
    }
    setShowPaymentModal(true);
    setTimeout(() => {
      setShowPaymentModal(false);
      setPaymentDone(true);
      Toast.show({
        type: "success",
        text1: `₹500 Payment Successful ✅`,
        text2: `Paid via ${selectedMethod}`,
      });
    }, 2000);
  };

  const handleDone = () => {
    if (!paymentDone) {
      Toast.show({
        type: "error",
        text1: "Please complete payment first",
      });
      return;
    }
    router.push("/Bookings");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.summaryTitle}>Booking Summary</Text>
          <Text style={styles.summaryText}>Hostel: {hostelName}</Text>
          <Text style={styles.summaryText}>Name: {fullName}</Text>
          <Text style={styles.summaryText}>Mobile: {mobile}</Text>
          <Text style={styles.summaryText}>Email: {email}</Text>
          <Text style={styles.summaryText}>Aadhaar: {aadhaarName}</Text>
          <Text style={styles.summaryText}>Room Sharing: {roomSharing}</Text>
          <Text style={styles.summaryText}>Duration: {duration}</Text>
        </View>

        <Text style={styles.selectText}>Choose a Payment Method</Text>

        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.name}
            style={[
              styles.paymentOption,
              selectedMethod === method.name && styles.paymentOptionSelected,
            ]}
            onPress={() => {
              setSelectedMethod(method.name);
              setPaymentDone(false); // Reset if changing method
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.paymentIcon}>{method.icon}</Text>
            <Text style={styles.paymentOptionText}>{method.name}</Text>
            {selectedMethod === method.name && (
              <Ionicons name="checkmark-circle" size={22} color="#22c55e" />
            )}
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[
            styles.payBtn,
            (!selectedMethod || paymentDone) && styles.payBtnDisabled,
          ]}
          onPress={handlePay500}
          activeOpacity={selectedMethod ? 0.8 : 1}
          disabled={!selectedMethod || paymentDone}
        >
          <Text style={styles.payBtnText}>
            {paymentDone ? "₹500 Paid ✅" : "Pay ₹500"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.doneBtn,
            !paymentDone && styles.doneBtnDisabled,
          ]}
          onPress={handleDone}
          activeOpacity={paymentDone ? 0.8 : 1}
          disabled={!paymentDone}
        >
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showPaymentModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Redirecting to Payment Gateway...</Text>
          </View>
        </View>
      </Modal>

      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  backButton: {
    padding: 6,
    borderRadius: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f2937",
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginVertical: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 5,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#e67e22",
  },
  summaryText: {
    fontSize: 15,
    marginBottom: 8,
    color: "#374151",
  },
  selectText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 14,
    color: "#111827",
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 2,
  },
  paymentOptionSelected: {
    borderWidth: 2,
    borderColor: "#3b82f6",
  },
  paymentIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  paymentOptionText: {
    flex: 1,
    fontSize: 17,
    color: "#374151",
    fontWeight: "600",
  },
  payBtn: {
    backgroundColor: "#1e40af",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
  },
  payBtnDisabled: {
    backgroundColor: "#9ca3af",
  },
  payBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
  doneBtn: {
    backgroundColor: "#f59e0b",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 4,
  },
  doneBtnDisabled: {
    backgroundColor: "#d1d5db",
  },
  doneText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 12,
  },
  modalText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
  },
});
