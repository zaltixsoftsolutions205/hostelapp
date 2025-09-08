// app/SettingsPage.tsx
import { useThemeContext } from "@/components/ui/ThemeContext";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
} from "react-native";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function SettingsPage() {
  const { isDark, toggleTheme } = useThemeContext();
  const [notifications, setNotifications] = useState(true);
  const [activeSection, setActiveSection] = useState<null | string>(null);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const theme = {
    background: isDark ? "#1E1E1E" : "#fff",
    cardBackground: isDark ? "#2c2c2c" : "#f9f9f9",
    text: isDark ? "#fff" : "#222831",
    header: isDark ? "#f0c987" : "#ff7b54",
    subText: isDark ? "#ccc" : "#555",
    logoutBtn: "#ff7b54",
    saveBtn: isDark ? "#b5651d" : "#8b4513",
    cancelBtn: isDark ? "#555" : "#a9a9a9",
    switchTrack: { true: isDark ? "#b5651d" : "#8b4513", false: isDark ? "#555" : "#ccc" },
  };

  const handleLogout = () => {
    Toast.show({
      type: "success",
      text1: "Logged Out ✅",
      text2: "You have successfully logged out.",
    });
    setTimeout(() => router.replace("/"), 1200);
  };

  const renderSection = () => {
    switch (activeSection) {
      case "editProfile":
        return (
          <View style={[styles.sectionContent, { backgroundColor: theme.cardBackground }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Edit Profile</Text>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.subText }]}
              placeholder="Full Name"
              placeholderTextColor={theme.subText}
            />
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.subText }]}
              placeholder="Email"
              keyboardType="email-address"
              placeholderTextColor={theme.subText}
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: theme.saveBtn }]}
                onPress={() => setActiveSection(null)}
              >
                <Text style={styles.saveText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.cancelBtn }]}
                onPress={() => setActiveSection(null)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      case "changePassword":
        return (
          <View style={[styles.sectionContent, { backgroundColor: theme.cardBackground }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Change Password</Text>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.subText }]}
              placeholder="Current Password"
              secureTextEntry
              placeholderTextColor={theme.subText}
            />
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.subText }]}
              placeholder="New Password"
              secureTextEntry
              placeholderTextColor={theme.subText}
            />
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.subText }]}
              placeholder="Confirm Password"
              secureTextEntry
              placeholderTextColor={theme.subText}
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: theme.saveBtn }]}
                onPress={() => setActiveSection(null)}
              >
                <Text style={styles.saveText}>Update</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.cancelBtn }]}
                onPress={() => setActiveSection(null)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      case "aboutApp":
        return (
          <View style={[styles.sectionContent, { backgroundColor: theme.cardBackground }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>About App</Text>
            <Text style={[styles.aboutText, { color: theme.text }]}>
              This is a sample settings app made in React Native. All features are demo content.
            </Text>
            <TouchableOpacity
              style={[styles.cancelBtn, { backgroundColor: theme.cancelBtn, marginTop: 10 }]}
              onPress={() => setActiveSection(null)}
            >
              <Text style={styles.cancelText}>Back</Text>
            </TouchableOpacity>
          </View>
        );
      case "privacyPolicy":
        return (
          <View style={[styles.sectionContent, { backgroundColor: theme.cardBackground }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Privacy Policy</Text>
            <Text style={[styles.aboutText, { color: theme.text }]}>
              Your privacy is important. We do not share your data with any third party.
            </Text>
            <TouchableOpacity
              style={[styles.cancelBtn, { backgroundColor: theme.cancelBtn, marginTop: 10 }]}
              onPress={() => setActiveSection(null)}
            >
              <Text style={styles.cancelText}>Back</Text>
            </TouchableOpacity>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Header with Safe Top Padding */}
      <View style={[styles.headerContainer, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={theme.header} />
          <Text style={[styles.backText, { color: theme.header }]}>Back</Text>
        </TouchableOpacity>

        {/* Centered Heading (moved down) */}
        <View style={[styles.headerCenter, { top: 40 }]}>
          <Text style={[styles.header, { color: theme.header }]}>⚙️ Settings</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
        {/* Profile Card */}
        <View
          style={[
            styles.profileCard,
            { backgroundColor: theme.cardBackground, width: width - 32, alignSelf: "center" },
          ]}
        >
          <Icon name="account-circle" size={65} color={theme.header} />
          <View style={{ marginLeft: 14 }}>
            <Text style={[styles.profileName, { color: theme.text }]}>Anjali</Text>
            <Text style={[styles.profileEmail, { color: theme.subText }]}>
              anjaligarlapati2308@gmail.com
            </Text>
          </View>
        </View>

        {/* Options */}
        {activeSection === null ? (
          <>
            {/* General Section */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>General</Text>
            <TouchableOpacity
              style={[styles.option, { backgroundColor: theme.cardBackground }]}
              onPress={() => setActiveSection("editProfile")}
            >
              <Icon name="account-edit" size={22} color={theme.header} />
              <Text style={[styles.optionText, { color: theme.text }]}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.option, { backgroundColor: theme.cardBackground }]}
              onPress={() => setActiveSection("changePassword")}
            >
              <Icon name="lock-reset" size={22} color={theme.header} />
              <Text style={[styles.optionText, { color: theme.text }]}>Change Password</Text>
            </TouchableOpacity>

            {/* Preferences */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Preferences</Text>
            <View style={[styles.optionRow, { backgroundColor: theme.cardBackground }]}>
              <Icon name="bell-ring" size={22} color={theme.header} />
              <Text style={[styles.optionText, { color: theme.text }]}>Notifications</Text>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={theme.switchTrack}
                thumbColor="#fff"
                style={{ marginLeft: "auto" }}
              />
            </View>

            <View style={[styles.optionRow, { backgroundColor: theme.cardBackground }]}>
              <Icon name="theme-light-dark" size={22} color={theme.header} />
              <Text style={[styles.optionText, { color: theme.text }]}>Dark Mode</Text>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={theme.switchTrack}
                thumbColor="#fff"
                style={{ marginLeft: "auto" }}
              />
            </View>

            {/* About Section */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>About</Text>
            <TouchableOpacity
              style={[styles.option, { backgroundColor: theme.cardBackground }]}
              onPress={() => setActiveSection("aboutApp")}
            >
              <Icon name="information" size={22} color={theme.header} />
              <Text style={[styles.optionText, { color: theme.text }]}>About App</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.option, { backgroundColor: theme.cardBackground }]}
              onPress={() => setActiveSection("privacyPolicy")}
            >
              <Icon name="shield-check" size={22} color={theme.header} />
              <Text style={[styles.optionText, { color: theme.text }]}>Privacy Policy</Text>
            </TouchableOpacity>

            {/* Logout */}
            <TouchableOpacity
              style={[styles.logoutBtn, { backgroundColor: theme.logoutBtn }]}
              onPress={handleLogout}
            >
              <Icon name="logout" size={22} color="#fff" />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </>
        ) : (
          renderSection()
        )}
      </ScrollView>
      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    zIndex: 2,
  },
  backText: {
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 4,
  },
  headerCenter: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
  },
  header: { fontSize: 22, fontWeight: "700" },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  profileName: { fontSize: 18, fontWeight: "bold" },
  profileEmail: { fontSize: 14, marginTop: 3 },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 10 },
  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  optionText: { marginLeft: 12, fontSize: 15 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 14,
    marginTop: 30,
    justifyContent: "center",
    elevation: 2,
  },
  logoutText: { color: "#fff", fontSize: 16, marginLeft: 8, fontWeight: "600" },
  sectionContent: { padding: 16, borderRadius: 14, marginTop: 20 },
  input: { padding: 12, borderRadius: 10, marginBottom: 12, borderWidth: 1 },
  saveBtn: {
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    flex: 1,
    marginRight: 8,
  },
  cancelBtn: { padding: 12, borderRadius: 10, alignItems: "center", flex: 1 },
  saveText: { color: "#fff", fontWeight: "600" },
  cancelText: { color: "#fff", fontWeight: "600" },
  aboutText: { fontSize: 14, lineHeight: 20, marginBottom: 10 },
  buttonRow: { flexDirection: "row", justifyContent: "space-between" },
});
