import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Animated,
  Dimensions,
  TouchableWithoutFeedback,
  Image,
  FlatList,
  Modal,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";

const { width, height } = Dimensions.get("window");

export default function Home() {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [nearbyMode, setNearbyMode] = useState(false);
  const [nearbyHostels, setNearbyHostels] = useState<any[]>([]);
  const [allHostels, setAllHostels] = useState<any[]>([
    { name: "GreenView Boys Hostel", price: "₹4500 / month", location: "Kukatpally", rating: 4.5, image: "https://picsum.photos/300/200?1" },
    { name: "Sunrise Girls PG", price: "₹6000 / month", location: "L.B. Nagar", rating: 4.2, image: "https://picsum.photos/300/200?2" },
    { name: "Elite Residency", price: "₹5500 / month", location: "Secunderabad", rating: 4.8, image: "https://picsum.photos/300/200?3" },
  ]);
  const [filteredHostels, setFilteredHostels] = useState<any[]>([]);
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedSharingTypes, setSelectedSharingTypes] = useState<number[]>([]);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [priceInput, setPriceInput] = useState(maxPrice.toString());
  const [selectedGender, setSelectedGender] = useState<string>("");
  const [profileVisible, setProfileVisible] = useState(false);

  const amenitiesOptions = ["AC", "Wi-Fi", "Parking", "Verified Hostels", "Washing Machine", "Drinking Water"];
  const sharingOptions = [1, 2, 3, 4, 5];
  const genderOptions = ["Boys", "Girls", "Co-living"];
  const slideAnim = useState(new Animated.Value(-width * 0.75))[0];

  useEffect(() => {
    if (searchText.trim().length === 0) {
      setFilteredHostels([]);
    } else {
      const lowerSearch = searchText.toLowerCase();
      const filtered = allHostels.filter(h =>
        h.name.toLowerCase().includes(lowerSearch) ||
        h.location.toLowerCase().includes(lowerSearch)
      );
      setFilteredHostels(filtered);
    }
  }, [searchText, allHostels]);

  const toggleMenu = () => {
    if (isMenuOpen) {
      Animated.timing(slideAnim, { toValue: -width * 0.75, duration: 300, useNativeDriver: true }).start(() => setIsMenuOpen(false));
    } else {
      setIsMenuOpen(true);
      Animated.timing(slideAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start();
    }
  };

  const handleNearby = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission to access location was denied!");
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      // Mock nearby hostels
      const nearby = [
        { name: "GreenView Boys Hostel", price: "₹4500 / month", location: "Kukatpally", rating: 4.5, image: "https://picsum.photos/300/200?1" },
        { name: "Sunrise Girls PG", price: "₹6000 / month", location: "L.B. Nagar", rating: 4.2, image: "https://picsum.photos/300/200?2" },
        { name: "Elite Residency", price: "₹5500 / month", location: "Secunderabad", rating: 4.8, image: "https://picsum.photos/300/200?3" },
      ];
      setNearbyHostels(nearby);
      setSearchText(nearby[0].location);
      setNearbyMode(true);
    } catch (error) {
      console.error(error);
      alert("Error fetching location. Try again!");
    }
  };

  const toggleAmenity = (item: string) => {
    setSelectedAmenities(selectedAmenities.includes(item) ? selectedAmenities.filter(a => a !== item) : [...selectedAmenities, item]);
  };

  const toggleSharingType = (sharing: number) => {
    setSelectedSharingTypes(selectedSharingTypes.includes(sharing) ? selectedSharingTypes.filter(r => r !== sharing) : [...selectedSharingTypes, sharing]);
  };

  const toggleGender = (gender: string) => {
    setSelectedGender(selectedGender === gender ? "" : gender);
  };

  const removeFilter = (type: string, value: string | number) => {
    if (type === "amenity") setSelectedAmenities(selectedAmenities.filter(a => a !== value));
    if (type === "sharing") setSelectedSharingTypes(selectedSharingTypes.filter(r => r !== value));
    if (type === "price") { setMaxPrice(20000); setPriceInput("20000"); }
    if (type === "gender") setSelectedGender("");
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
    <View style={styles.nearbyCard}>
      <Image source={{ uri: item.image }} style={styles.nearbyImage} resizeMode="cover" />
      <View style={{ padding: 10 }}>
        <Text style={styles.nearbyTitle}>{item.name}</Text>
        <Text style={styles.nearbyLocation}>{item.location}</Text>
        <Text style={styles.nearbyPrice}>{item.price}</Text>
        <Text style={styles.nearbyRating}>⭐ {item.rating}</Text>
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
    <SafeAreaView style={styles.pageBg} edges={["top", "right", "left"]}>
      {isMenuOpen && <TouchableWithoutFeedback onPress={toggleMenu}><View style={styles.overlay} /></TouchableWithoutFeedback>}
      <Animated.View style={[styles.sideMenu, { transform: [{ translateX: slideAnim }] }]}>
        <View style={styles.profileSection}>
          <Ionicons name="person-circle-outline" size={64} color="#ff7b54" />
          <Text style={styles.profileName}>John Doe</Text>
          <Text style={styles.profileEmail}>johndoe@email.com</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.menuGroup}>
          {[
            { icon: "home-outline", label: "Home", route: "/Home" },
            { icon: "book-outline", label: "Bookings", route: "/Bookings" },
            { icon: "notifications-outline", label: "Notifications", route: "/Notifications" },
            { icon: "call-outline", label: "Contact", route: "/Contact" },
            { icon: "chatbubble-ellipses-outline", label: "Feedback", route: "/Feedback" },
          ].map((item, i) => (
            <TouchableOpacity key={i} style={styles.menuItem} onPress={() => { toggleMenu(); router.push(item.route); }}>
              <Ionicons name={item.icon as any} size={22} color="#eeeeee" style={{ marginRight: 12 }} />
              <Text style={styles.menuText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.bottomMenu}>
          {[
            { icon: "settings-outline", label: "Settings", route: "/Settings" },
            { icon: "log-in-outline", label: "Logout", route: "/login" },
          ].map((item, i) => (
            <TouchableOpacity key={i} style={styles.menuItem} onPress={() => { toggleMenu(); router.push(item.route); }}>
              <Ionicons name={item.icon as any} size={22} color="#eeeeee" style={{ marginRight: 12 }} />
              <Text style={styles.menuText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
      <View style={styles.flexGrowContainer}>
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.topBar}>
            <TouchableOpacity onPress={toggleMenu}><Ionicons name="menu" size={28} color="#000" /></TouchableOpacity>
            <Text style={styles.logo}>Fyndom</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TouchableOpacity onPress={() => router.push("/Notifications")}>
                <Ionicons name="notifications-outline" size={27} color="#000" style={{ marginRight: 18 }} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => router.push("/Profile")}>
                <Ionicons name="person-circle-outline" size={32} color="#000" />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={18} color="#fff" />
            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search hostels, areas..."
              placeholderTextColor="#ccc"
              style={styles.searchInput}
            />
          </View>
          {filteredHostels.length > 0 ? (
            <FlatList
              data={filteredHostels}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderNearbyHostel}
              numColumns={2}
              columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 16 }}
              ListHeaderComponent={<Text style={styles.sectionTitle}>Search Results</Text>}
              scrollEnabled={false}
            />
          ) : (
            <>
              <View style={styles.row}>
                {!nearbyMode && <TouchableOpacity style={styles.orangeBtn} onPress={handleNearby}><Text style={styles.orangeBtnText}>Nearby</Text></TouchableOpacity>}
                <TouchableOpacity style={styles.orangeBtn} onPress={() => setFilterVisible(true)}>
                  <Ionicons name="options-outline" size={16} color="#fff" style={{ marginRight: 6 }} />
                  <Text style={styles.orangeBtnText}>Filters</Text>
                </TouchableOpacity>
              </View>
              {/* Quick Locations */}
              {!nearbyMode && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Quick Locations</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {[
                      { name: "Charminar Zone", icon: "🕌" },
                      { name: "L.B. Nagar Zone", icon: "🚌" },
                      { name: "Kukatpally Zone", icon: "🎓" },
                      { name: "Serilingampally Zone", icon: "💻" },
                      { name: "Secunderabad Zone", icon: "🚆" },
                      { name: "Khairatabad Zone", icon: "👥" },
                    ].map((place, i) => (
                      <TouchableOpacity
                        key={i}
                        style={styles.squareCard}
                        activeOpacity={0.7}
                        onPress={() =>
                          router.push(`/ZoneLocations?zone=${encodeURIComponent(place.name)}`)
                        }
                      >
                        <Text style={styles.emojiIcon}>{place.icon}</Text>
                        <Text style={styles.cardLabel}>{place.name}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}
              {/* Categories */}
              {!nearbyMode && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Categories</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {[
                      { icon: "star-outline", title: "Top Rated", desc: "Best rated hostels near you" },
                      { icon: "pricetag-outline", title: "Low Price", desc: "Affordable PGs & rooms" },
                      { icon: "flame-outline", title: "Most Booked", desc: "Trending & most popular" },
                    ].map((cat, i) => (
                      <TouchableOpacity key={i} style={styles.bigCard} activeOpacity={0.7}>
                        <Ionicons name={cat.icon as any} size={32} color="#ff7b54" style={{ marginRight: 16 }} />
                        <View>
                          <Text style={styles.bigCardTitle}>{cat.title}</Text>
                          <Text style={styles.bigCardDesc}>{cat.desc}</Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}
              {/* Offers */}
              {!nearbyMode && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Offers</Text>
                    <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {[
                      { name: "Festival Discounts" },
                      { name: "Referral Offers" },
                      { name: "Special Coupons" }
                    ].map((offer, i) => (
                      <TouchableOpacity key={i} style={styles.bigCard} activeOpacity={0.7}>
                        <Ionicons name="gift-outline" size={32} color="#ff7b54" style={{ marginRight: 16 }} />
                        <View>
                          <Text style={styles.bigCardTitle}>{offer.name}</Text>
                          <Text style={styles.bigCardDesc}>Coming Soon</Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}
              {/* Popular Hostels */}
              {!nearbyMode && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Popular Hostels</Text>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {[
                      { name: "GreenView Boys Hostel", price: "₹4500 / month" },
                      { name: "Sunrise Girls PG", price: "₹6000 / month" },
                      { name: "Elite Residency", price: "₹5500 / month" }
                    ].map((hostel, i) => (
                      <TouchableOpacity key={i} style={styles.bigCard} activeOpacity={0.7}>
                        <Ionicons name="home-outline" size={32} color="#ff7b54" style={{ marginRight: 16 }} />
                        <View>
                          <Text style={styles.bigCardTitle}>{hostel.name}</Text>
                          <Text style={styles.bigCardDesc}>{hostel.price}</Text>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}
              {/* Nearby Hostels */}
              {nearbyMode && (
                <View style={styles.section}>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Nearby Hostels</Text>
                    <TouchableOpacity onPress={() => { setNearbyMode(false); setSearchText(""); }}><Text style={styles.seeAll}>Back</Text></TouchableOpacity>
                  </View>
                  <FlatList
                    data={nearbyHostels}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={renderNearbyHostel}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 16 }}
                    scrollEnabled={false}
                  />
                </View>
              )}
            </>
          )}
        </ScrollView>
      </View>
      {/* Filters Modal */}
      <Modal visible={filterVisible} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
          <TouchableWithoutFeedback onPress={() => setFilterVisible(false)}>
            <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }} />
          </TouchableWithoutFeedback>
          <View style={styles.filterModalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.filterModalTitle}>Filters</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 16 }}>
                {selectedAmenities.map(a => (
                  <TouchableOpacity key={a} onPress={() => removeFilter("amenity", a)} style={[styles.filterTag, { backgroundColor: "#ff7b54" }]}>
                    <Text style={{ color: "#fff", fontWeight: "600" }}>{a} ✕</Text>
                  </TouchableOpacity>
                ))}
                {selectedSharingTypes.map(r => (
                  <TouchableOpacity key={r} onPress={() => removeFilter("sharing", r)} style={[styles.filterTag, { backgroundColor: "#ff7b54" }]}>
                    <Text style={{ color: "#fff", fontWeight: "600" }}>{r} Sharing ✕</Text>
                  </TouchableOpacity>
                ))}
                {selectedGender && (
                  <TouchableOpacity onPress={() => removeFilter("gender", selectedGender)} style={[styles.filterTag, { backgroundColor: "#ff7b54" }]}>
                    <Text style={{ color: "#fff", fontWeight: "600" }}>{selectedGender} ✕</Text>
                  </TouchableOpacity>
                )}
                {maxPrice !== 20000 && (
                  <TouchableOpacity onPress={() => removeFilter("price", maxPrice)} style={[styles.filterTag, { backgroundColor: "#ff7b54" }]}>
                    <Text style={{ color: "#fff", fontWeight: "600" }}>₹{maxPrice} ✕</Text>
                  </TouchableOpacity>
                )}
              </View>
              <Text style={styles.filterSectionTitle}>Amenities</Text>
              <View style={styles.filterOptionsContainer}>
                {amenitiesOptions.map((item, i) => (
                  <TouchableOpacity key={i} onPress={() => toggleAmenity(item)} style={styles.filterOption}>
                    <View style={[styles.checkbox, { borderColor: selectedAmenities.includes(item) ? "#ff7b54" : "#ccc" }]}>
                      {selectedAmenities.includes(item) && <View style={styles.checkboxInner} />}
                    </View>
                    <Text style={styles.filterOptionText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.filterSectionTitle}>Sharing Types</Text>
              <View style={styles.filterOptionsContainer}>
                {sharingOptions.map((r, i) => (
                  <TouchableOpacity key={i} onPress={() => toggleSharingType(r)} style={styles.filterOption}>
                    <View style={[styles.checkbox, { borderColor: selectedSharingTypes.includes(r) ? "#ff7b54" : "#ccc" }]}>
                      {selectedSharingTypes.includes(r) && <View style={styles.checkboxInner} />}
                    </View>
                    <Text style={styles.filterOptionText}>{r} Sharing</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.filterSectionTitle}>Gender</Text>
              <View style={styles.filterOptionsContainer}>
                {genderOptions.map((g, i) => (
                  <TouchableOpacity key={i} onPress={() => toggleGender(g)} style={styles.filterOption}>
                    <View style={[styles.checkbox, { borderColor: selectedGender === g ? "#ff7b54" : "#ccc" }]}>
                      {selectedGender === g && <View style={styles.checkboxInner} />}
                    </View>
                    <Text style={styles.filterOptionText}>{g}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.filterSectionTitle}>Max Price</Text>
              <TextInput
                value={priceInput}
                onChangeText={setPriceInput}
                placeholder="Enter max price"
                keyboardType="numeric"
                style={styles.priceInput}
              />
              <View style={styles.filterModalActions}>
                <TouchableOpacity style={styles.cancelBtn} onPress={cancelFilters}>
                  <Text style={{ color: "#fff", fontWeight: "600" }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.applyBtn} onPress={applyFilters}>
                  <Text style={{ color: "#fff", fontWeight: "600" }}>Apply</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pageBg: {
    flex: 1,
    backgroundColor: "#fff"
  },
  flexGrowContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexGrow: 1,
    backgroundColor: "#fff"
  },
  overlay: {
    position: "absolute",
    top: 0, left: 0, height: "100%", width: "100%",
    backgroundColor: "rgba(0,0,0,0.4)", zIndex: 5
  },
  sideMenu: {
    position: "absolute", top: 0, bottom: 0, left: 0,
    width: width * 0.75,
    backgroundColor: "#222831",
    padding: 20,
    zIndex: 10,
    height: "100%"
  },
  profileSection: {
    alignItems: "center", marginBottom: 20
  },
  profileName: {
    fontSize: 18, fontWeight: "bold", color: "#fff", marginTop: 8
  },
  profileEmail: {
    fontSize: 13, color: "#aaa", marginTop: 2
  },
  divider: {
    height: 1, backgroundColor: "#393e46", marginVertical: 12
  },
  menuGroup: {
    flexGrow: 1
  },
  bottomMenu: {
    marginTop: "auto"
  },
  menuItem: {
    flexDirection: "row", alignItems: "center", marginBottom: 18
  },
  menuText: {
    fontSize: 16, color: "#eeeeee", fontWeight: "500"
  },
  topBar: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16
  },
  logo: {
    fontSize: 22, fontWeight: "bold", color: "#ff7b54"
  },
  searchBar: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#393e46", borderRadius: 25,
    paddingHorizontal: 15, paddingVertical: 6, marginBottom: 14
  },
  searchInput: {
    flex: 1, marginLeft: 8, fontSize: 14, color: "#fff"
  },
  row: {
    flexDirection: "row", justifyContent: "space-between", marginBottom: 16
  },
  orangeBtn: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#ff7b54", borderRadius: 8,
    paddingVertical: 8, paddingHorizontal: 16
  },
  orangeBtnText: {
    color: "#fff", fontWeight: "600"
  },
  section: {
    marginBottom: 22
  },
  sectionTitle: {
    fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#000"
  },
  sectionHeader: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12
  },
  seeAll: {
    fontSize: 13, color: "#ff7b54", fontWeight: "600"
  },
  squareCard: {
    width: 100, height: 100, backgroundColor: "#eeeeee",
    borderRadius: 12, marginRight: 12,
    alignItems: "center", justifyContent: "center"
  },
  emojiIcon: {
    fontSize: 28
  },
  cardLabel: {
    fontSize: 13, fontWeight: "600", color: "#222831", marginTop: 4, textAlign: "center"
  },
  bigCard: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#222831", borderRadius: 14,
    padding: 20, marginRight: 16,
    width: 260, minHeight: 120
  },
  bigCardTitle: {
    fontSize: 17, fontWeight: "bold", color: "#eeeeee"
  },
  bigCardDesc: {
    fontSize: 14, color: "#ffd369", marginTop: 4
  },
  nearbyCard: {
    backgroundColor: "#fff", borderRadius: 12, width: (width - 48) / 2,
    overflow: "hidden", marginBottom: 16,
    borderWidth: 1, borderColor: "#ddd"
  },
  nearbyImage: {
    width: "100%", height: 120, backgroundColor: "#eee"
  },
  nearbyTitle: {
    fontSize: 16, fontWeight: "bold", marginTop: 6
  },
  nearbyLocation: {
    fontSize: 13, color: "#555", marginTop: 2
  },
  nearbyPrice: {
    fontSize: 14, color: "#ff7b54", marginTop: 4
  },
  nearbyRating: {
    fontSize: 13, color: "#444", marginTop: 2
  },
  viewBtn: {
    marginTop: 6, backgroundColor: "#ff7b54", paddingVertical: 6, borderRadius: 6, alignItems: "center"
  },
  viewBtnText: {
    color: "#fff", fontWeight: "600"
  },
  filterTag: {
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginRight: 6, marginBottom: 6
  },
  cancelBtn: {
    flex: 1, backgroundColor: "#a1a1aa", paddingVertical: 8, borderRadius: 10, alignItems: "center", marginRight: 8
  },
  applyBtn: {
    flex: 1, backgroundColor: "#f97316", paddingVertical: 8, borderRadius: 10, alignItems: "center", marginLeft: 8
  },
  filterOptionsContainer: {
    flexDirection: "row", flexWrap: "wrap", marginBottom: 12, justifyContent: "flex-start"
  },
  filterOption: {
    width: "48%", flexDirection: "row", alignItems: "center", marginBottom: 12
  },
  checkbox: {
    width: 20, height: 20, borderRadius: 4, borderWidth: 2, justifyContent: "center", alignItems: "center", marginRight: 12
  },
  checkboxInner: {
    width: 12, height: 12, backgroundColor: "#ff7b54", borderRadius: 2,
  },
  filterOptionText: {
    fontSize: 14, color: "#ff7b54"
  },
  filterModalContent: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    maxHeight: height * 0.85,
    minHeight: height * 0.55,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.18, shadowRadius: 6,
    elevation: 8
  },
  filterModalTitle: {
    fontSize: 20, fontWeight: "bold", marginBottom: 16, color: "#ff7b54"
  },
  filterSectionTitle: {
    fontSize: 16, fontWeight: "600", marginBottom: 8, color: "#ff7b54"
  },
  priceInput: {
    borderWidth: 1, borderColor: "#ccc", borderRadius: 16,
    paddingHorizontal: 14, paddingVertical: 10,
    marginBottom: 16, fontSize: 14, width: "100%"
  },
  filterModalActions: {
    flexDirection: "row", justifyContent: "space-between", marginTop: 6, marginBottom: 16
  }
});
