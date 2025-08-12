import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Path, Svg } from 'react-native-svg';

// Logo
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
      color={isActive ? '#0A192F' : '#8892B0'}
    />
    <Text style={[styles.footerButtonText, isActive && styles.footerButtonTextActive]}>{text}</Text>
  </TouchableOpacity>
);

export default function HighwaySelectionScreen({ onBack, onContinue }) {
  const [pressedHighway, setPressedHighway] = useState(null);

  const highways = [
    'via Dhule road',
    'via Pune road',
    'via Mumbai road',
    'via Chattrapati Sambhajinagar road',
    'via Peth road',
    'via Dindori road',
    'via Gangapur road',
    'via Trambakshevar road'
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Logo */}
      <View style={styles.logoRow}>
        <AppLogo />
        <Text style={styles.appName}>MARGDARSHAK</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Select Your Highway</Text>

      {/* Highway list */}
      <ScrollView contentContainerStyle={{ paddingBottom: 90 }}>
        {highways.map((hw) => {
          const isPressed = pressedHighway === hw;
          return (
            <TouchableOpacity
              key={hw}
              style={[
                styles.hwButton,
                isPressed ? styles.orangeButton : styles.blueButton
              ]}
              onPressIn={() => setPressedHighway(hw)}
              onPressOut={() => setPressedHighway(null)}
              onPress={() => {
                if (typeof onContinue === 'function') {
                  onContinue(hw); // instantly go to FacilitiesScreen
                }
              }}
            >
              <Ionicons name="car-sport-outline" size={20} color="#fff" style={{ marginRight: 12 }} />
              <Text style={styles.hwText}>{hw}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <FooterButton iconName="home" text="Home" isActive onPress={() => {}} />
        <FooterButton iconName="call" text="Emergency" onPress={() => {}} />
        <FooterButton iconName="notifications" text="Notification" onPress={() => {}} />
        <FooterButton iconName="ellipsis-horizontal" text="More" onPress={() => {}} />
        <FooterButton iconName="person" text="Profile" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A192F', paddingTop: 50 },
  header: { paddingHorizontal: 20, marginBottom: 6 },
  logoRow: { alignItems: 'center', marginBottom: 14 },
  appName: { color: '#fff', fontSize: 20, fontWeight: '700', marginTop: 8, letterSpacing: 2 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700', textAlign: 'center', marginVertical: 12 },
  hwButton: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, marginBottom: 12 },
  blueButton: { backgroundColor: '#13678A' },
  orangeButton: { backgroundColor: '#FF6600' },
  hwText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: '#dee2e6',
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  footerButton: { alignItems: 'center' },
  footerButtonText: { color: '#6c757d', fontSize: 12 },
  footerButtonTextActive: { color: '#0A192F', fontWeight: '600' },
});