import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  Alert,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function Profile() {
  const router = useRouter();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileName, setProfileName] = useState("John Doe");
  const [profileMobile, setProfileMobile] = useState("9876543210");
  const [profileEmail, setProfileEmail] = useState("johndoe@email.com");
  const [profilePassword, setProfilePassword] = useState("");
  const insets = useSafeAreaInsets();

  const screenWidth = Dimensions.get("window").width;
  const imageSize = screenWidth * 0.35;
  const iconSize = imageSize * 0.25;

  const pickImageAsync = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission required", "Permission to access gallery is required!");
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const takePhotoAsync = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission required", "Permission to access camera is required!");
      return;
    }
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const showImagePickerOptions = () => {
    Alert.alert(
      "Update Profile Picture",
      "Choose an option",
      [
        { text: "Capture Photo", onPress: takePhotoAsync },
        { text: "Select from Gallery", onPress: pickImageAsync },
        { text: "Cancel", style: "cancel" },
      ],
      { cancelable: true }
    );
  };

  const saveChanges = () => {
    Alert.alert("Success", "Your profile changes have been saved!");
  };

  const showHelp = () => {
    Alert.alert(
      "📞 Help & Support",
      "For assistance, you can reach us at:\n\n📧 Email: support@example.com\n📱 Mobile: +91 98765 43210",
      [{ text: "OK", style: "default" }]
    );
  };

  return (
    <SafeAreaView style={[styles.page, { paddingTop: insets.top || 20 }]}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color="#ff7b54" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>👤 My Profile</Text>
          <View style={{ width: 26 }} />
        </View>

        {/* Profile Image */}
        <TouchableOpacity
          style={[styles.imageContainer, { width: imageSize, height: imageSize }]}
          onPress={showImagePickerOptions}
          activeOpacity={0.7}
        >
          {profileImage ? (
            <Image
              source={{ uri: profileImage }}
              style={[
                styles.profileImage,
                { width: imageSize, height: imageSize, borderRadius: imageSize / 2 },
              ]}
            />
          ) : (
            <View
              style={[
                styles.placeholder,
                { width: imageSize, height: imageSize, borderRadius: imageSize / 2 },
              ]}
            >
              <Ionicons name="person" size={imageSize * 0.55} color="#bbb" />
              <Text style={styles.addPhotoText}>Add Photo</Text>
            </View>
          )}

          {/* Edit Icon */}
          <TouchableOpacity
            style={[
              styles.editIconContainer,
              { width: iconSize, height: iconSize, borderRadius: iconSize / 2 },
            ]}
            onPress={showImagePickerOptions}
          >
            <Ionicons name="camera" size={iconSize * 0.6} color="#fff" />
          </TouchableOpacity>
        </TouchableOpacity>

        <Text style={styles.name}>{profileName}</Text>

        {/* Input Card */}
        <View style={styles.card}>
          <View style={styles.inputGroup}>
            <Ionicons name="call-outline" size={20} color="#ff7b54" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profileMobile}
              onChangeText={setProfileMobile}
              keyboardType="phone-pad"
              maxLength={15}
              placeholder="Mobile Number"
            />
          </View>

          <View style={styles.inputGroup}>
            <Ionicons name="mail-outline" size={20} color="#ff7b54" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profileEmail}
              onChangeText={setProfileEmail}
              keyboardType="email-address"
              placeholder="Email"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Ionicons name="lock-closed-outline" size={20} color="#ff7b54" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={profilePassword}
              onChangeText={setProfilePassword}
              secureTextEntry
              placeholder="Enter new password"
            />
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity
          style={[styles.saveButton, { opacity: profileMobile && profileEmail ? 1 : 0.6 }]}
          disabled={!profileMobile || !profileEmail}
          onPress={saveChanges}
        >
          <Text style={styles.saveButtonText}>💾 Save Changes</Text>
        </TouchableOpacity>

        {/* Menu Section (Help only) */}
        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem} onPress={showHelp}>
            <Ionicons name="help-circle-outline" size={26} color="#007aff" />
            <Text style={styles.menuText}>Help</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#fff" },

  // Header row
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ff7b54",
    textAlign: "center",
  },

  // Container
  container: {
    paddingBottom: 60,
  },

  // Profile Image
  imageContainer: {
    alignSelf: "center",
    marginVertical: 20,
    position: "relative",
  },
  profileImage: { resizeMode: "cover" },
  placeholder: {
    backgroundColor: "#f1f1f1",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addPhotoText: { color: "#888", marginTop: 8, fontSize: 14 },
  editIconContainer: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#ff7b54",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },

  name: {
    color: "#222",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 22,
    marginBottom: 16,
  },

  // Card
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },

  // Input group
  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginBottom: 14,
    paddingVertical: 6,
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#222",
  },

  // Save button
  saveButton: {
    backgroundColor: "#ff7b54",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginHorizontal: 16,
  },
  saveButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },

  // Menu Section
  menuSection: {
    marginTop: 30,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    overflow: "hidden",
    marginHorizontal: 16,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  menuText: {
    fontSize: 16,
    marginLeft: 15,
    color: "#333",
    fontWeight: "500",
  },
});
