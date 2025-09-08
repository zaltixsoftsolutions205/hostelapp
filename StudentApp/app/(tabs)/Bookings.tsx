import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useThemeContext } from "@/components/ui/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const bookingsData = [
  {
    id: "1",
    name: "Green Valley Hostel",
    status: "Pending",
    statusColor: "#f39c12",
    checkIn: "2024-01-15",
    duration: "Monthly",
    amount: "₹8500",
  },
  {
    id: "2",
    name: "Comfort Inn PG",
    status: "Confirmed",
    statusColor: "#27ae60",
    checkIn: "2023-12-01",
    duration: "Monthly",
    amount: "₹6500",
  },
];

export default function Bookings() {
  const router = useRouter();
  const { isDark } = useThemeContext();
  const insets = useSafeAreaInsets();

  const theme = {
    background: isDark ? "#1E1E1E" : "#fff",
    cardBackground: isDark ? "#2c2c2c" : "#f9f9f9",
    text: isDark ? "#fff" : "#222831",
    headerText: isDark ? "#f0c987" : "#ff7b54",
  };

  const renderBooking = ({ item }: any) => (
    <View style={[styles.card, { backgroundColor: theme.cardBackground }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.hostelName, { color: theme.headerText }]}>
          {item.name}
        </Text>
        <Text
          style={[styles.statusBadge, { backgroundColor: item.statusColor }]}
        >
          {item.status}
        </Text>
      </View>

      <View style={styles.detailsBox}>
        <Text style={[styles.detail, { color: theme.text }]}>
          📅 Check-in: {item.checkIn}
        </Text>
        <Text style={[styles.detail, { color: theme.text }]}>
          ⏳ Duration: {item.duration}
        </Text>
        <Text style={[styles.detail, { color: theme.text }]}>
          💰 Amount: {item.amount}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Back button */}
<TouchableOpacity
  style={[styles.backButton, { marginTop: insets.top + 10 }]}
  onPress={() => router.back()}
>
  <Ionicons name="arrow-back" size={22} color="#ff7b54" />
  <Text style={[styles.backText, { color: "#ff7b54" }]}>Back</Text>
</TouchableOpacity>

      <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}>
        <Text style={[styles.title, { color: theme.headerText }]}>
          📖 My Bookings
        </Text>

        <FlatList
          data={bookingsData}
          renderItem={renderBooking}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 16,
  },
  backText: {
    fontSize: 16,
    marginLeft: 6,
    fontWeight: "500",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  card: {
    padding: 18,
    borderRadius: 14,
    marginBottom: 16,
    width: width - 32,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  hostelName: {
    fontSize: 18,
    fontWeight: "600",
  },
  statusBadge: {
    color: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    fontSize: 13,
    fontWeight: "600",
    overflow: "hidden",
    textAlign: "center",
  },
  detailsBox: {
    marginTop: 6,
  },
  detail: {
    fontSize: 15,
    marginBottom: 6,
  },
});
