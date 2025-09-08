// app/index.tsx
import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { useThemeContext } from "@/components/ui/ThemeContext"; // ✅ dark mode support

export default function WelcomeScreen() {
  const router = useRouter();
  const { isDark } = useThemeContext(); // ✅ dark mode state

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? "#111827" : "#fff" }}>
      <View style={styles.inner}>
        {/* Logo */}
        <Image
          source={require("../assets/fyndom_logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Title */}
        <Text style={[styles.title, isDark && styles.textDark]}>
          Welcome to Fyndom
        </Text>

        {/* Tagline */}
        <Text style={[styles.tagline, isDark && styles.textDark]}>
          Discover. Connect. Grow with Fyndom
        </Text>

        {/* Get Started Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/Register")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

        {/* Link to Login */}
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={[styles.link, isDark && styles.linkDark]}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  inner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#111827",
  },
  tagline: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#374151",
  },
  button: {
    width: "100%",
    backgroundColor: "#28a745", // ✅ same as login
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
    elevation: 2, // ✅ subtle shadow for button
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { color: "#007AFF", marginTop: 10, fontSize: 14 },
  linkDark: { color: "#60a5fa" },
  textDark: { color: "#fff" },
});
