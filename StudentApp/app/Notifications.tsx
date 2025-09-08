// app/(tabs)/Notifications.tsx
import React from "react";
import { View, Text, StyleSheet, FlatList, SafeAreaView, Dimensions, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

type Notification = {
  id: string;
  type: "success" | "warning" | "info";
  title: string;
  description: string;
  time: string;
  isNew: boolean;
};

const notifications: Notification[] = [
  {
    id: "1",
    type: "success",
    title: "Booking Confirmed",
    description: "Your booking at Green Valley Hostel has been confirmed.",
    time: "2 hours ago",
    isNew: true,
  },
  {
    id: "2",
    type: "warning",
    title: "Payment Reminder",
    description: "Your monthly payment is due in 3 days.",
    time: "1 day ago",
    isNew: true,
  },
  {
    id: "3",
    type: "info",
    title: "New Hostel Available",
    description: "A new hostel matching your preferences is now available.",
    time: "3 days ago",
    isNew: false,
  },
];

export default function Notifications() {
  const router = useRouter();

  const renderIcon = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return <Ionicons name="checkmark-circle" size={24} color="#22c55e" />;
      case "warning":
        return <Ionicons name="alert-circle" size={24} color="#f59e0b" />;
      case "info":
        return <Ionicons name="information-circle" size={24} color="#3b82f6" />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.push("/Home")}>
          <Ionicons name="arrow-back" size={24} color="#1e293b" />
          <Text style={styles.backBtnText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.header}>Notifications</Text>
      </View>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        renderItem={({ item }) => (
          <View style={[styles.card, item.isNew && styles.newCard]}>
            <View style={styles.icon}>{renderIcon(item.type)}</View>
            <View style={styles.textContainer}>
              <View style={styles.titleRow}>
                <Text style={styles.title}>{item.title}</Text>
                {item.isNew && <Text style={styles.newBadge}>New</Text>}
              </View>
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 36,  // Move the whole block further down
    paddingBottom: 4,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  backBtnText: {
    color: "#1e293b",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
  container: {
    padding: 20,
    paddingTop: 14,
    paddingBottom: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 16, // some space between back button and heading
    color: "#1e293b",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  newCard: {
    backgroundColor: "#f0f9ff",
  },
  icon: {
    marginRight: 12,
    alignSelf: "center",
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1e293b",
    flexShrink: 1,
  },
  newBadge: {
    backgroundColor: "#3b82f6",
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 8,
  },
  description: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 4,
  },
  time: {
    fontSize: 12,
    color: "#94a3b8",
  },
});
