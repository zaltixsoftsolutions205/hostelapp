// app/SettingsScreen.tsx
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Settings ⚙️</Text>

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity style={styles.row}>
          <Ionicons name="person-circle" size={22} color="#4f46e5" />
          <Text style={styles.rowText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Ionicons name="key" size={22} color="#f59e0b" />
          <Text style={styles.rowText}>Change Password</Text>
        </TouchableOpacity>
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.rowBetween}>
          <View style={styles.row}>
            <Ionicons name="notifications" size={22} color="#10b981" />
            <Text style={styles.rowText}>Push Notifications</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>

        <View style={styles.rowBetween}>
          <View style={styles.row}>
            <Ionicons name="moon" size={22} color="#8b5cf6" />
            <Text style={styles.rowText}>Dark Mode</Text>
          </View>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      {/* Hostel Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hostel Settings</Text>
        <TouchableOpacity style={styles.row}>
          <MaterialCommunityIcons name="home-city" size={22} color="#ef4444" />
          <Text style={styles.rowText}>Manage Hostel Details</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <MaterialCommunityIcons name="clipboard-text" size={22} color="#3b82f6" />
          <Text style={styles.rowText}>Facilities & Amenities</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <MaterialCommunityIcons name="food" size={22} color="#22c55e" />
          <Text style={styles.rowText}>Food & Meal Plans</Text>
        </TouchableOpacity>
      </View>

      {/* Security */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <TouchableOpacity style={styles.row}>
          <Ionicons name="shield-checkmark" size={22} color="#16a34a" />
          <Text style={styles.rowText}>Privacy Policy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Ionicons name="document-text" size={22} color="#0ea5e9" />
          <Text style={styles.rowText}>Terms & Conditions</Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn}>
        <Ionicons name="log-out" size={20} color="white" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: {
    fontSize: 24,
    fontWeight: "700",
    padding: 16,
    color: "#111827",
  },
  section: {
    backgroundColor: "white",
    marginBottom: 16,
    padding: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 10, color: "#374151" },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  rowText: { fontSize: 15, marginLeft: 10, color: "#111827" },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  logoutBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ef4444",
    margin: 16,
    padding: 14,
    borderRadius: 10,
  },
  logoutText: { color: "white", fontWeight: "600", marginLeft: 8, fontSize: 16 },
});
