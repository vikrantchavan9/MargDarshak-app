import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Path, Svg } from "react-native-svg";

// Logo (not shown in screenshot but can be added at top if needed)
const AppLogo = () => (
  <Svg height="50" width="50" viewBox="0 0 100 100">
    <Path d="M50 10 C 25 10, 25 50, 50 50 C 75 50, 75 10, 50 10 Z" fill="#FF9933" />
    <Path d="M50 50 C 25 50, 25 90, 50 90 C 75 90, 75 50, 50 50 Z" fill="#13678A" />
    <Path d="M50 30 C 40 30, 40 50, 50 50 C 60 50, 60 30, 50 30 Z" fill="white" />
  </Svg>
);

// Footer Button
const FooterButton = ({ iconName, text, isActive, onPress }) => (
  <TouchableOpacity style={styles.footerButton} onPress={onPress}>
    <Ionicons
      name={isActive ? iconName : `${iconName}-outline`}
      size={20}
      color={isActive ? "#0A192F" : "#8892B0"}
    />
    <Text style={[styles.footerButtonText, isActive && styles.footerButtonTextActive]}>{text}</Text>
  </TouchableOpacity>
);

export default function FacilitiesScreen({ onBack, highwayName }) {
  const [pressed, setPressed] = useState(null);

  const facilities = [
    { id: "parking", label: "Parking", icon: "car-outline" },
    { id: "hospital", label: "Hospital", icon: "medical-outline" },
    { id: "accommodation", label: "Accommodation", icon: "bed-outline" },
    { id: "washroom", label: "Washroom", icon: "water-outline" },
    { id: "lostfound", label: "Lost & Found", icon: "help-circle-outline" },
    { id: "sos", label: "SOS", icon: "alert-circle-outline" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Highway name & Shahi-Snan Marg */}
      <View style={styles.pillRow}>
        <View style={styles.pill}>
          <Text style={styles.pillText}>{highwayName}</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Shahi-Snan Marg</Text>
        </View>
      </View>

      {/* Example images row */}
      <View style={styles.imageRow}>
        <Image
          source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Map_example.jpg" }}
          style={styles.image}
        />
        <Image
          source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Kumbh_Mela_Prayag.jpg" }}
          style={styles.image}
        />
      </View>

      {/* Facilities Grid */}
      <View style={styles.grid}>
        {facilities.map((f) => (
          <TouchableOpacity
            key={f.id}
            style={[
              styles.gridItem,
              pressed === f.id ? styles.orangeHighlight : null
            ]}
            onPressIn={() => setPressed(f.id)}
            onPressOut={() => setPressed(null)}
            onPress={() => console.log(`Selected ${f.label}`)}
          >
            <Ionicons name={f.icon} size={28} color="#fff" style={{ marginBottom: 6 }} />
            <Text style={styles.gridText}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <FooterButton iconName="home" text="Home" onPress={() => {}} />
        <FooterButton iconName="call" text="Emergency" onPress={() => {}} />
        <FooterButton iconName="notifications" text="Notification" onPress={() => {}} />
        <FooterButton iconName="ellipsis-horizontal" text="More" onPress={() => {}} />
        <FooterButton iconName="person" text="Profile" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A192F", paddingTop: 50 },
  header: { paddingHorizontal: 20, marginBottom: 10 },
  pillRow: { flexDirection: "row", justifyContent: "center", marginBottom: 12, gap: 10 },
  pill: {
    backgroundColor: "#FF6600",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pillText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  imageRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: 16 },
  image: { width: "45%", height: 100, borderRadius: 10 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 90,
  },
  gridItem: {
    width: "48%",
    backgroundColor: "#13678A",
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: "center",
    marginBottom: 12,
  },
  orangeHighlight: { backgroundColor: "#FF6600" },
  gridText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: "#dee2e6",
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  footerButton: { alignItems: "center" },
  footerButtonText: { color: "#6c757d", fontSize: 12 },
  footerButtonTextActive: { color: "#0A192F", fontWeight: "600" },
});