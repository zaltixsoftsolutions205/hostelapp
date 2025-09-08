import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import Toast from "react-native-toast-message";

const { width } = Dimensions.get("window");

export default function HostelDetails() {
  const router = useRouter();
  const { hostel } = useLocalSearchParams();
  const hostelData = hostel ? JSON.parse(hostel as string) : null;

  const [selectedSharing, setSelectedSharing] = useState<number | null>(null);
  const [feedbacks, setFeedbacks] = useState(
    hostelData?.feedbacks || [
      {
        name: "Rahul",
        rating: 5,
        description: "Very clean and friendly hostel. Loved the facilities!",
        media: ["https://picsum.photos/200/120?1"],
      },
    ]
  );

  const [newRating, setNewRating] = useState<number>(0);
  const [newDescription, setNewDescription] = useState<string>("");
  const [newImages, setNewImages] = useState<string[]>([]);

  const images =
    hostelData?.images || ["https://picsum.photos/400/200?1", "https://picsum.photos/400/200?2"];

  const sharingOptions =
    hostelData?.sharingOptions || [
      { type: "1 Sharing", price: 12000, available: 2 },
      { type: "2 Sharing", price: 8500, available: 8 },
      { type: "3 Sharing", price: 6500, available: 5 },
      { type: "4 Sharing", price: 5500, available: 7 },
      { type: "5 Sharing", price: 4500, available: 4 },
      { type: "6 Sharing", price: 3500, available: 10 },
    ];

  // Parse latitude and longitude as numbers, with fallback defaults
  const latitude = hostelData?.latitude ? Number(hostelData.latitude) : 17.385044;
  const longitude = hostelData?.longitude ? Number(hostelData.longitude) : 78.486671;

  // Handler to pick images from gallery
  const handleImagePick = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Toast.show({
        type: "error",
        text1: "Permission Required",
        text2: "Storage permission is needed to upload images.",
      });
      return;
    }
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 1,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setNewImages([...newImages, ...result.assets.map((a) => a.uri)]);
      }
    } catch {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Image selection failed.",
      });
    }
  };

  // Handler to take photo using camera
  const handleCameraPick = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Toast.show({
        type: "error",
        text1: "Permission Required",
        text2: "Camera permission is needed to take photos.",
      });
      return;
    }
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setNewImages([...newImages, ...result.assets.map((a) => a.uri)]);
      }
    } catch {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Camera capture failed.",
      });
    }
  };

  // Remove image at given index from newImages
  const removeImage = (index: number) => {
    const updatedImages = [...newImages];
    updatedImages.splice(index, 1);
    setNewImages(updatedImages);
  };

  // Render star rating component
  const renderStars = (rating: number, onPress?: (i: number) => void) =>
    [...Array(5)].map((_, i) => (
      <Text
        key={i}
        style={{ color: i < rating ? "#fbbf24" : "#cbd5e1", fontSize: 18 }}
        onPress={() => onPress && onPress(i + 1)}
      >
        ★
      </Text>
    ));

  const handleBooking = () => {
    if (selectedSharing === null) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Select a sharing option first!",
      });
      return;
    }
    router.push("/BookingForm");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Hostel Name */}
        <View style={styles.card}>
          <Text style={styles.hostelName}>{hostelData?.name || "Unnamed Hostel"}</Text>
        </View>

        {/* Image Slider */}
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {images.map((uri: string, index: number) => (
            <Image key={index} source={{ uri }} style={styles.hostelImage} />
          ))}
        </ScrollView>

        {/* Location, Rating, Price */}
        <View style={styles.card}>
          <Text style={styles.hostelAddress}>{hostelData?.address || "No address provided"}</Text>
          <Text style={styles.hostelRating}>{hostelData?.rating || "4.0"}</Text>
          <Text style={styles.hostelPrice}>{hostelData?.price || "8000"}</Text>
        </View>

        {/* Amenities */}
        {hostelData?.amenities && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Amenities</Text>
            <View style={styles.amenitiesRow}>
              {hostelData.amenities.map((a: string, i: number) => (
                <Text key={i} style={styles.amenity}>{a}</Text>
              ))}
            </View>
          </View>
        )}

        {/* Sharing Options */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Sharing Options</Text>
          <View style={styles.sharingRow}>
            {sharingOptions.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.sharingBox, selectedSharing === index && styles.selectedSharing]}
                onPress={() => setSelectedSharing(index)}
              >
                <Text style={styles.sharingType}>{option.type}</Text>
                <Text style={styles.sharingPrice}>₹{option.price}</Text>
                <Text style={[styles.sharingAvailability, { color: option.available > 0 ? "green" : "red" }]}>
                  {option.available > 0 ? `Available: ${option.available}` : "Not Available"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Guest Feedback Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Guest Feedback</Text>

          {/* Feedback Form */}
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontWeight: "600", marginBottom: 4 }}>Your Rating:</Text>
            <View style={{ flexDirection: "row" }}>{renderStars(newRating, setNewRating)}</View>

            <TextInput
              placeholder="Write your feedback..."
              value={newDescription}
              onChangeText={setNewDescription}
              style={styles.input}
              multiline
            />

            {/* Upload & Camera Buttons */}
            <View style={{ flexDirection: "row", gap: 10 }}>
              <TouchableOpacity onPress={handleImagePick} style={styles.uploadButton}>
                <Text style={{ color: "#fff" }}>Upload Images</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleCameraPick} style={[styles.uploadButton, { backgroundColor: "#924aef" }]}>
                <Text style={{ color: "#fff" }}>Take Photo</Text>
              </TouchableOpacity>
            </View>

            {/* Preview of Selected Images with Remove */}
            {newImages.length > 0 && (
              <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 8 }}>
                {newImages.map((uri, idx) => (
                  <View key={idx} style={{ position: "relative", marginRight: 8, marginBottom: 8 }}>
                    <Image source={{ uri }} style={{ width: 70, height: 70, borderRadius: 8 }} />
                    <TouchableOpacity
                      style={{
                        position: "absolute",
                        top: 2,
                        right: 2,
                        backgroundColor: "rgba(0,0,0,0.6)",
                        borderRadius: 12,
                        padding: 2,
                      }}
                      onPress={() => removeImage(idx)}
                    >
                      <Text style={{ color: "#fff", fontSize: 12 }}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* Feedback Submit Button */}
            <TouchableOpacity
              onPress={() => {
                if (!newDescription || newRating === 0) {
                  Toast.show({
                    type: "error",
                    text1: "Error",
                    text2: "Please provide rating and description",
                  });
                  return;
                }
                const newFb = { name: "You", rating: newRating, description: newDescription, media: newImages };
                setFeedbacks([newFb, ...feedbacks]);
                setNewRating(0);
                setNewDescription("");
                setNewImages([]);
                Toast.show({
                  type: "success",
                  text1: "Success",
                  text2: "Feedback submitted!",
                });
              }}
              style={styles.submitButton}
            >
              <Text style={{ color: "#fff", fontWeight: "600" }}>Submit Feedback</Text>
            </TouchableOpacity>
          </View>

          {/* Existing Feedbacks */}
          {feedbacks.map((fb, idx) => (
            <View key={idx} style={styles.feedbackBox}>
              <Text style={{ fontWeight: "600" }}>{fb.name}</Text>
              <View style={{ flexDirection: "row" }}>{renderStars(fb.rating)}</View>
              <Text style={{ color: "#475569", marginTop: 4 }}>{fb.description}</Text>
              {fb.media && fb.media.length > 0 && (
                <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 6 }}>
                  {fb.media.map((uri: string, i: number) => (
                    <Image key={i} source={{ uri }} style={{ width: 60, height: 60, borderRadius: 6, marginRight: 6, marginBottom: 6 }} />
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Map Section with visible coordinates */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Location</Text>
          <Text style={styles.coordinatesText}>Latitude: {latitude.toFixed(6)}</Text>
          <Text style={styles.coordinatesText}>Longitude: {longitude.toFixed(6)}</Text>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude,
              longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker coordinate={{ latitude, longitude }} title={hostelData?.name || "Hostel Location"} />
          </MapView>
        </View>

        {/* Book Button */}
        <TouchableOpacity
          style={[styles.bookButton, selectedSharing === null && { backgroundColor: "#9ca3af" }]}
          disabled={selectedSharing === null}
          onPress={handleBooking}
        >
          <Text style={styles.bookText}>{selectedSharing !== null ? "Book Now" : "Select a Sharing Option"}</Text>
        </TouchableOpacity>

        {/* Back */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingBottom: 20 },
  hostelImage: { width: width - 60, height: 220, borderRadius: 15, marginRight: 15 },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  hostelName: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  hostelRating: { fontSize: 16, color: "#f59e0b", marginVertical: 4 },
  hostelAddress: { fontSize: 14, color: "#6b7280" },
  hostelPrice: { fontSize: 18, fontWeight: "bold", marginTop: 4 },
  sectionTitle: { fontSize: 15, fontWeight: "bold", marginBottom: 8 },
  amenitiesRow: { flexDirection: "row", flexWrap: "wrap" },
  amenity: {
    backgroundColor: "#e0f2fe",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    margin: 4,
    color: "#2563eb",
  },
  feedbackBox: { backgroundColor: "#f1f5f9", padding: 12, borderRadius: 10, marginBottom: 10 },
  sharingRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  sharingBox: {
    width: (width - 70) / 2,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderColor: "#cbd5e1",
  },
  selectedSharing: { borderColor: "#2563eb", backgroundColor: "#dbeafe" },
  sharingType: { fontWeight: "bold" },
  sharingPrice: { color: "#ee7b10ff", fontWeight: "600" },
  sharingAvailability: { fontSize: 13 },
  bookButton: {
    backgroundColor: "#170f00ff",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 16,
  },
  bookText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  backButton: {
    backgroundColor: "#6b7280",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  backText: { color: "#fff", fontWeight: "600" },
  map: { width: "100%", height: 200, borderRadius: 12 },
  input: { borderWidth: 1, borderColor: "#cbd5e1", borderRadius: 8, padding: 10, marginTop: 6, color: "#000" },
  uploadButton: {
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
    alignItems: "center",
  },
  submitButton: {
    backgroundColor: "#16a34a",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  coordinatesText: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
  },
});
