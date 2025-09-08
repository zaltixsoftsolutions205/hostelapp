// app/SearchPage.tsx
import { useThemeContext } from "@/components/ui/ThemeContext";
import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
  FlatList,
  Image,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

// Simulated hostel data
const allHostels = [
  { id: 1, name: "Green Valley Hostel", area: "Hitech City", distance: 1.2, price: 4500, rating: 4.5, image: "https://picsum.photos/300/200?1" },
  { id: 2, name: "Sunrise PG", area: "Madhapur", distance: 0.9, price: 6000, rating: 4.2, image: "https://picsum.photos/300/200?2" },
  { id: 3, name: "Blue Sky Hostel", area: "Gachibowli", distance: 2.1, price: 5000, rating: 4.7, image: "https://picsum.photos/300/200?3" },
  { id: 4, name: "City Center PG", area: "Kondapur", distance: 1.8, price: 5500, rating: 4.3, image: "https://picsum.photos/300/200?4" },
  { id: 5, name: "Golden Nest Hostel", area: "Hitech City", distance: 0.5, price: 4800, rating: 4.6, image: "https://picsum.photos/300/200?5" },
];

export default function SearchPage() {
  const [location, setLocation] = useState("");
  const [nearbyHostels, setNearbyHostels] = useState<any[]>([]);
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedRoomTypes, setSelectedRoomTypes] = useState<number[]>([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [priceInput, setPriceInput] = useState(maxPrice.toString());

  const { isDark } = useThemeContext();
  const router = useRouter();

  const amenitiesOptions = ["AC", "Wi-Fi", "Parking", "Verified Hostels", "Washing Machine", "Drinking Water"];
  const roomOptions = [1, 2, 3, 4, 5];

  const fetchNearbyHostels = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLocation("Permission denied");
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(`Lat: ${loc.coords.latitude.toFixed(3)}, Lon: ${loc.coords.longitude.toFixed(3)}`);

      const nearby = allHostels.filter(h => h.distance <= 2);
      setNearbyHostels(nearby);
    } catch (error) {
      console.error(error);
      setLocation("Unable to fetch location");
    }
  };

  const toggleAmenity = (item: string) => {
    setSelectedAmenities(selectedAmenities.includes(item)
      ? selectedAmenities.filter(a => a !== item)
      : [...selectedAmenities, item]
    );
  };

  const toggleRoomType = (room: number) => {
    setSelectedRoomTypes(selectedRoomTypes.includes(room)
      ? selectedRoomTypes.filter(r => r !== room)
      : [...selectedRoomTypes, room]
    );
  };

  const removeFilter = (type: string, value: string | number) => {
    if (type === "amenity") setSelectedAmenities(selectedAmenities.filter(a => a !== value));
    if (type === "room") setSelectedRoomTypes(selectedRoomTypes.filter(r => r !== value));
    if (type === "price") {
      setMaxPrice(20000);
      setPriceInput("20000");
    }
  };

  const applyFilters = () => {
    const price = parseInt(priceInput, 10);
    setMaxPrice(!isNaN(price) && price > 0 ? price : 20000);
    setFilterVisible(false);
  };

  const cancelFilters = () => {
    setPriceInput(maxPrice.toString());
    setFilterVisible(false);
  };

  const renderNearbyHostel = ({ item }: any) => (
    <View style={[styles.hostelCard, { backgroundColor: isDark ? "#333" : "#fff" }]}>
      <Image source={{ uri: item.image }} style={styles.hostelImage} resizeMode="cover" />
      <View style={{ padding: 8 }}>
        <Text style={[styles.hostelName, { color: isDark ? "#fff" : "#000" }]} numberOfLines={1}>{item.name}</Text>
        <Text style={{ color: isDark ? "#ccc" : "#555", fontSize: 12 }}>{item.area}</Text>
        <Text style={{ color: "#ff7b54", fontSize: 12, marginTop: 2 }}>₹{item.price} / month</Text>
        <Text style={{ color: isDark ? "#ccc" : "#444", fontSize: 12, marginTop: 1 }}>⭐ {item.rating}</Text>
        <TouchableOpacity
          style={styles.viewBtn}
          onPress={() => router.push({ pathname: "/HostelDetails", params: { hostel: JSON.stringify(item) } })}
        >
          <Text style={styles.viewBtnText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? "#1E1E1E" : "#f9fafb" }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 60 }}>
        
        {/* Back Button */}
        <TouchableOpacity 
          onPress={() => router.back()} 
          style={{ flexDirection: "row", alignItems: "center", marginBottom: 0, marginTop: 16 }}
        >
          <Ionicons name="arrow-back" size={20} color="#ff7b54" />  {/* Orange arrow */}
          <Text style={{ color: "#ff7b54", fontSize: 14, fontWeight: "600", marginLeft: 6 }}>Back</Text>
        </TouchableOpacity>

        {/* Search Box */}
        <View style={{ marginTop: 4 }}>
          <View style={[styles.searchBox, { backgroundColor: isDark ? "#333" : "#fff", borderColor: isDark ? "#555" : "#c19a6b" }]}>
            <Icon name="magnify" size={20} color={isDark ? "#bbb" : "#64748b"} style={{ marginRight: 6 }} />
            <TextInput
              placeholder="Search hostels, areas..."
              placeholderTextColor={isDark ? "#aaa" : "#888"}
              style={{ flex: 1, fontSize: 13, color: isDark ? "#fff" : "#000", paddingVertical: 4 }}
              value={location}
              onChangeText={setLocation}
            />
          </View>
        </View>

        {/* Nearby + Filter Buttons */}
        <View style={{ flexDirection: "row", marginTop: 16 }}>
          <TouchableOpacity style={[styles.detectBtn, { flex: 1, marginRight: 8 }]} onPress={fetchNearbyHostels}>
            <Icon name="crosshairs-gps" size={18} color="#fff" />
            <Text style={styles.detectText}>Nearby</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.detectBtn, { flex: 1, marginLeft: 8 }]} onPress={() => setFilterVisible(true)}>
            <Icon name="filter-variant" size={18} color="#fff" />
            <Text style={styles.detectText}>Filters</Text>
          </TouchableOpacity>
        </View>

        {/* Active Filters */}
        {(selectedAmenities.length > 0 || selectedRoomTypes.length > 0 || maxPrice < 20000) && (
          <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 12 }}>
            {selectedAmenities.map((a, idx) => (
              <TouchableOpacity key={idx} style={styles.filterTag} onPress={() => removeFilter("amenity", a)}>
                <Text style={{ color: "#fff", fontSize: 12 }}>{a} ✕</Text>
              </TouchableOpacity>
            ))}
            {selectedRoomTypes.map((r, idx) => (
              <TouchableOpacity key={idx} style={styles.filterTag} onPress={() => removeFilter("room", r)}>
                <Text style={{ color: "#fff", fontSize: 12 }}>{r} Sharing ✕</Text>
              </TouchableOpacity>
            ))}
            {maxPrice < 20000 && (
              <TouchableOpacity style={styles.filterTag} onPress={() => removeFilter("price", 0)}>
                <Text style={{ color: "#fff", fontSize: 12 }}>Up to ₹{maxPrice} ✕</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Nearby Hostels */}
        {nearbyHostels.length > 0 && (
          <View style={{ marginTop: 16 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 12 }}>
              <Text style={{ fontSize: 16, fontWeight: "bold", color: isDark ? "#fff" : "#000" }}>Nearby Hostels</Text>
              <TouchableOpacity 
                onPress={() => setNearbyHostels([])} 
                style={{ flexDirection: "row", alignItems: "center" }}
              >
                <Ionicons name="arrow-back" size={16} color="#ff7b54" />
                <Text style={{ color: "#ff7b54", fontWeight: "600", fontSize: 13, marginLeft: 4 }}>
                  Back
                </Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={nearbyHostels}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderNearbyHostel}
              numColumns={2}
              columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 12 }}
              scrollEnabled={false}
            />
          </View>
        )}

        {/* Filter Modal */}
        <Modal visible={filterVisible} animationType="slide" transparent={true} onRequestClose={() => setFilterVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: isDark ? "#2c2c2c" : "#fff" }]}>
              <ScrollView>
                <Text style={[styles.modalTitle, { color: isDark ? "#fff" : "#f97316" }]}>Filters</Text>

                {/* Amenities */}
                <Text style={[styles.sectionTitle, { color: isDark ? "#fff" : "#f97316" }]}>Amenities</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                  {amenitiesOptions.map((item, idx) => (
                    <TouchableOpacity key={idx} style={{ flexDirection: "row", alignItems: "center", width: "50%", marginVertical: 6 }} onPress={() => toggleAmenity(item)}>
                      <View
                        style={{
                          width: 20,
                          height: 20,
                          borderWidth: 2,
                          borderRadius: 6,
                          marginRight: 6,
                          borderColor: "#f97316",
                          backgroundColor: selectedAmenities.includes(item) ? "#f97316" : "transparent",
                        }}
                      />
                      <Text style={{ color: isDark ? "#ddd" : "#4b2e0f", fontSize: 12 }}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Price */}
                <Text style={[styles.sectionTitle, { color: isDark ? "#fff" : "#f97316" }]}>Max Price</Text>
                <TextInput
                  style={[styles.priceInput, { borderColor: "#f97316", color: isDark ? "#fff" : "#000" }]}
                  keyboardType="numeric"
                  value={priceInput}
                  onChangeText={setPriceInput}
                  placeholder="Enter max price"
                  placeholderTextColor={isDark ? "#aaa" : "#888"}
                />

                {/* Room Types */}
                <Text style={[styles.sectionTitle, { color: isDark ? "#fff" : "#f97316" }]}>Room Type</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                  {roomOptions.map((r, idx) => (
                    <TouchableOpacity key={idx} style={{ flexDirection: "row", alignItems: "center", width: "50%", marginVertical: 6 }} onPress={() => toggleRoomType(r)}>
                      <View
                        style={{
                          width: 20,
                          height: 20,
                          borderWidth: 2,
                          borderRadius: 6,
                          marginRight: 6,
                          borderColor: "#f97316",
                          backgroundColor: selectedRoomTypes.includes(r) ? "#f97316" : "transparent",
                        }}
                      />
                      <Text style={{ color: isDark ? "#ddd" : "#4b2e0f", fontSize: 12 }}>{r} Sharing</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Cancel + Apply */}
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 16 }}>
                  <TouchableOpacity style={styles.cancelBtn} onPress={cancelFilters}>
                    <Text style={{ color: "#fff", fontWeight: "600", fontSize: 12 }}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.applyBtn} onPress={applyFilters}>
                    <Text style={{ color: "#fff", fontWeight: "600", fontSize: 12 }}>Apply</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
  },
  detectBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: "#f97316", paddingVertical: 10, borderRadius: 14 },
  detectText: { color: "#fff", marginLeft: 4, fontSize: 13, fontWeight: "600" },
  hostelCard: { borderRadius: 12, width: (width - 48) / 2, overflow: "hidden", borderWidth: 1, borderColor: "#ddd" },
  hostelImage: { width: "100%", height: 100, backgroundColor: "#eee" },
  hostelName: { fontSize: 14, fontWeight: "600", marginTop: 4 },
  viewBtn: { marginTop: 4, backgroundColor: "#ff7b54", paddingVertical: 4, borderRadius: 6, alignItems: "center" },
  viewBtnText: { color: "#fff", fontWeight: "600", fontSize: 12 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  modalContent: { maxHeight: "80%", borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 16 },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  sectionTitle: { fontSize: 14, fontWeight: "600", marginTop: 12, marginBottom: 6 },
  priceInput: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, fontSize: 12 },
  cancelBtn: { flex: 1, backgroundColor: "#a1a1aa", paddingVertical: 8, borderRadius: 10, alignItems: "center", marginRight: 8 },
  applyBtn: { flex: 1, backgroundColor: "#f97316", paddingVertical: 8, borderRadius: 10, alignItems: "center", marginLeft: 8 },
  filterTag: { backgroundColor: "#f97316", paddingHorizontal: 6, paddingVertical: 4, borderRadius: 12, marginRight: 6, marginBottom: 6 },
});
