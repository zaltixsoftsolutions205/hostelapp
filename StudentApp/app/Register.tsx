// app/index.tsx (Sign Up)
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
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const isTablet = width >= 768;

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  // ✅ Form validation
  const validateForm = () => {
    if (!fullName.trim()) {
      Toast.show({ type: "error", text1: "Full name required" });
      return false;
    }
    if (!mobile.trim()) {
      Toast.show({ type: "error", text1: "Mobile number required" });
      return false;
    }
    if (!email.trim()) {
      Toast.show({ type: "error", text1: "Email required" });
      return false;
    }
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      Toast.show({ type: "error", text1: "Invalid email format" });
      return false;
    }
    if (!password.trim()) {
      Toast.show({ type: "error", text1: "Password required" });
      return false;
    }
    if (!confirmPassword.trim()) {
      Toast.show({ type: "error", text1: "Confirm your password" });
      return false;
    }
    if (password !== confirmPassword) {
      Toast.show({ type: "error", text1: "Passwords do not match" });
      return false;
    }
    return true;
  };

  const handleSignUp = () => {
    if (!validateForm()) return;

    Toast.show({
      type: "success",
      text1: "Account Created 🎉",
      text2: "You can now log in",
    });
    setTimeout(() => router.replace("/login"), 1500); // ✅ go to Sign In page
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Welcome 👋</Text>
        </View>
        <Text style={styles.subtitle}>Create a new account</Text>

        {/* Signup Fields */}
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={fullName}
          onChangeText={setFullName}
        />

        <Text style={styles.label}>Mobile Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter mobile number"
          keyboardType="phone-pad"
          value={mobile}
          onChangeText={setMobile}
        />

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0, borderWidth: 0 }]}
            placeholder="Enter password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color="#475569"
            />
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <Text style={styles.label}>Confirm Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0, borderWidth: 0 }]}
            placeholder="Re-enter password"
            secureTextEntry={!showConfirmPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <Ionicons
              name={showConfirmPassword ? "eye-off" : "eye"}
              size={20}
              color="#475569"
            />
          </TouchableOpacity>
        </View>

        {/* Sign Up Button */}
        <TouchableOpacity style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Redirect to Sign In */}
        <View style={styles.switchContainer}>
          <Text style={styles.switchText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text style={styles.switchLink}> Sign In</Text>
          </TouchableOpacity>
        </View>

        <Toast />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: isTablet ? 40 : 20,
  },
  header: {
    alignItems: "center",
    marginBottom: isTablet ? 15 : 10,
  },
  title: { fontSize: isTablet ? 28 : 30, fontWeight: "bold", color: "#111827" },
  subtitle: {
    fontSize: isTablet ? 14 : 16,
    color: "#374151",
    marginBottom: isTablet ? 15 : 20,
    textAlign: "center",
  },
  label: {
    alignSelf: "flex-start",
    marginLeft: 5,
    fontSize: isTablet ? 13 : 14,
    fontWeight: "600",
    color: "#1e3a8a",
    marginBottom: 4,
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: isTablet ? 10 : 12,
    borderRadius: 10,
    marginBottom: isTablet ? 12 : 15,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    marginBottom: isTablet ? 12 : 15,
    backgroundColor: "#fff",
    paddingRight: 10,
  },
  eyeIcon: {
    padding: 8,
  },
  button: {
    backgroundColor: "#28a745",
    paddingVertical: isTablet ? 12 : 14,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: isTablet ? 15 : 16,
    fontWeight: "bold",
  },
  switchContainer: { flexDirection: "row", marginTop: 15 },
  switchText: { fontSize: isTablet ? 13 : 14, color: "#475569" },
  switchLink: {
    fontSize: isTablet ? 13 : 14,
    fontWeight: "bold",
    color: "#28a745",
  },
});
