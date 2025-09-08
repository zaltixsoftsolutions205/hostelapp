// app/Payments.tsx
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useThemeContext } from "@/components/ui/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function Payments() {
  const { isDark } = useThemeContext();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const theme = {
    background: isDark ? "#1E1E1E" : "#fff",
    cardBackground: isDark ? "#2c2c2c" : "#f9f9f9",
    text: isDark ? "#fff" : "#222831",
    headerText: isDark ? "#f0c987" : "#ff7b54",
  };

  const payments = [
    {
      id: "1",
      hostel: "Green Valley Hostel",
      amount: "₹8,500",
      date: "2024-01-01",
      method: "UPI",
      status: "Paid",
    },
    {
      id: "2",
      hostel: "Comfort Inn PG",
      amount: "₹6,500",
      date: "2023-12-01",
      method: "Bank Transfer",
      status: "Pending",
    },
  ];

  const renderPayment = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: theme.cardBackground, width: width - 32, alignSelf: "center" },
      ]}
      activeOpacity={item.status === "Pending" ? 0.8 : 1} // only clickable for Pending
      onPress={() => {
        if (item.status === "Pending") {
          router.push({ pathname: "/PaymentMethod", params: item });
        }
      }}
    >
      <View style={styles.row}>
        <Text style={[styles.hostel, { color: theme.headerText }]}>{item.hostel}</Text>
        <View
          style={[
            styles.statusBadge,
            item.status === "Paid" ? styles.paid : styles.pending,
          ]}
        >
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <Text style={[styles.detail, { color: theme.text }]}>💰 Amount: {item.amount}</Text>
      <Text style={[styles.detail, { color: theme.text }]}>📅 Date: {item.date}</Text>
      <Text style={[styles.detail, { color: theme.text }]}>💳 Method: {item.method}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header with Back Button */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={theme.headerText} />
          <Text style={[styles.backText, { color: theme.headerText }]}>Back</Text>
        </TouchableOpacity>

        {/* Centered Heading */}
        <Text
          style={[
            styles.heading,
            {
              color: theme.headerText,
              position: "absolute",
              left: 0,
              right: 0,
              textAlign: "center",
              top: 40,
            },
          ]}
        >
          📜 Payment History
        </Text>
      </View>

      <FlatList
        data={payments}
        renderItem={renderPayment}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: 10 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },
  backText: {
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 4,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  hostel: {
    fontSize: 18,
    fontWeight: "600",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  paid: {
    backgroundColor: "#22c55e",
  },
  pending: {
    backgroundColor: "#f59e0b",
  },
  statusText: {
    color: "#fff",
    fontWeight: "600",
  },
  detail: {
    fontSize: 15,
    marginTop: 4,
  },
});
