import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Animated,
  Dimensions,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function HostelOwnerHome() {
  const router = useRouter();

  // Solid color cards
  const boxes = [
    { title: "Enter Hostel Location", icon: "map-marker-radius", color: "#FF6B6B", route: "/HostelLocation" },
    { title: "Upload Hostel Media", icon: "image-multiple", color: "#4ECDC4", route: "/UploadMedia" },
    { title: "Enter Room Details", icon: "bed-empty", color: "#71e7efff", route: "/RoomDetails" },
    { title: "Set Pricing", icon: "currency-inr", color: "#6A4C93", route: "/Pricing" },
    { title: "Facilities & Amenities", icon: "sofa", color: "#FF9F1C", route: "/Facilities" },
  ];

  const handleBoxPress = (route: string) => {
    if (route) router.push(route);
  };

  return (
    <ImageBackground
      source={require("../../assets/background.jpg")}
      style={styles.container}
      resizeMode="cover"
      blurRadius={4}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <View style={styles.overlay} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.header}>🏠 Hostel Owner Dashboard</Text>
          <Text style={styles.subHeader}>Manage your hostel like a pro ✨</Text>
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          {boxes.map((box, index) => {
            const scale = new Animated.Value(1);

            const onPressIn = () => {
              Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
            };
            const onPressOut = () => {
              Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: true }).start();
            };

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={0.9}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                onPress={() => handleBoxPress(box.route)}
                style={styles.cardWrapper}
              >
                <Animated.View style={{ transform: [{ scale }] }}>
                  <View style={[styles.card, { backgroundColor: box.color }]}>
                    <View style={styles.iconCircle}>
                      <Icon name={box.icon} size={32} color="#fff" />
                    </View>
                    <Text style={styles.cardText}>{box.title}</Text>
                  </View>
                </Animated.View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

// Smaller card size
const CARD_SIZE = width * 0.38;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  scrollContainer: {
    paddingVertical: 40,
    alignItems: "center",
  },
  headerContainer: {
    marginTop: StatusBar.currentHeight ? StatusBar.currentHeight + 20 : 50,
    marginBottom: 25,
    alignItems: "center",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  subHeader: {
    fontSize: 15,
    color: "#fff",
    marginTop: 6,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  cardWrapper: {
    margin: 10,
  },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  cardText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    paddingHorizontal: 4,
  },
});
