import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    Dimensions,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function UploadMedia() {
  const [media, setMedia] = useState<any[]>([]);
  const router = useRouter();

  const pickMedia = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      setMedia([...media, ...result.assets]);
    }
  };

  const handleUpload = () => {
    if (media.length === 0) {
      Alert.alert("No files selected", "Please select images/videos first.");
      return;
    }
    Alert.alert("Upload Successful", `${media.length} file(s) ready to upload!`);
    console.log("Uploading files:", media);
  };

  return (
    <View style={styles.container}>
      {/* Decorative "Home-style" Background */}
      <View style={styles.roofShape} />
      <View style={styles.wallShape1} />
      <View style={styles.wallShape2} />

      {/* Back to Dashboard Button */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.push("/HostelOwnerHome")}
      >
        <View style={styles.backBtnInner}>
          <Icon name="arrow-left" size={20} color="#fff" />
          <Text style={styles.backText}>Back to Dashboard</Text>
        </View>
      </TouchableOpacity>

      {media.length === 0 ? (
        <View style={styles.centeredContainer}>
          {/* Added home-city icon here */}
          <Icon name="home-city" size={60} color="#8AB6A1" style={{ marginBottom: 20 }} />

          <Text style={styles.header}>Upload Hostel Media</Text>
          <Text style={styles.subHeader}>
            Add beautiful images & videos of your hostel
          </Text>

          <View style={styles.centerButtons}>
            <TouchableOpacity style={styles.actionButton} onPress={pickMedia}>
              <Icon name="plus-box" size={30} color="#fff" />
              <Text style={styles.buttonText}>Choose Files</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: "#D9822B" }]}
              onPress={handleUpload}
            >
              <Icon name="cloud-upload" size={30} color="#fff" />
              <Text style={styles.buttonText}>Upload</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <FlatList
          data={media}
          keyExtractor={(item, index) => index.toString()}
          numColumns={3}
          contentContainerStyle={styles.flatList}
          renderItem={({ item }) => (
            <View style={styles.mediaBox}>
              {item.type?.startsWith("video") ? (
                <Icon name="video" size={40} color="#fff" />
              ) : (
                <Image source={{ uri: item.uri }} style={styles.thumbnail} />
              )}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#f5f5f0",
  },

  // Background Shapes (Home-Like)
  roofShape: {
    position: "absolute",
    top: -100,
    left: width / 2 - 100,
    width: 200,
    height: 200,
    backgroundColor: "#8B5E3C",
    transform: [{ rotate: "45deg" }],
    opacity: 0.12,
    zIndex: 0,
  },
  wallShape1: {
    position: "absolute",
    width: width,
    height: 100,
    backgroundColor: "#8AB6A1",
    top: 0,
    left: 0,
    opacity: 0.08,
    zIndex: 0,
  },
  wallShape2: {
    position: "absolute",
    width: width * 0.6,
    height: 120,
    backgroundColor: "#D9822B",
    bottom: 0,
    right: 0,
    opacity: 0.06,
    zIndex: 0,
  },

  backBtn: {
    marginTop: 40,
    alignSelf: "flex-start",
    borderRadius: 10,
    overflow: "hidden",
    zIndex: 2,
  },
  backBtnInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#D9822B",
    borderRadius: 8,
  },
  backText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },

  centeredContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#3E3E3E",
    textAlign: "center",
    marginBottom: 10,
  },
  subHeader: {
    fontSize: 16,
    color: "#3E3E3E",
    textAlign: "center",
    marginBottom: 30,
  },
  centerButtons: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  actionButton: {
    flexDirection: "row",
    backgroundColor: "#8AB6A1",
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 10,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 10,
    fontSize: 16,
  },
  mediaBox: {
    width: width / 3.3,
    height: width / 3.3,
    margin: 5,
    borderRadius: 12,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  flatList: {
    paddingVertical: 20,
    alignItems: "center",
    zIndex: 2,
  },
});
