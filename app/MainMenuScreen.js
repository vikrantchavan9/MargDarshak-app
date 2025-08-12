import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Path, Svg } from 'react-native-svg';

// MargDarshak Logo
const AppLogo = () => (
  <Svg height="60" width="60" viewBox="0 0 100 100">
    <Path d="M50 10 C 25 10, 25 50, 50 50 C 75 50, 75 10, 50 10 Z" fill="#FF9933" />
    <Path d="M50 50 C 25 50, 25 90, 50 90 C 75 90, 75 50, 50 50 Z" fill="#13678A" />
    <Path d="M50 30 C 40 30, 40 50, 50 50 C 60 50, 60 30, 50 30 Z" fill="white" />
  </Svg>
);

// Reusable Footer Button
const FooterButton = ({ iconName, text, isActive, onPress }) => (
  <TouchableOpacity style={styles.footerButton} onPress={onPress}>
    <Ionicons
      name={isActive ? iconName : `${iconName}-outline`}
      size={22}
      color={isActive ? '#0A192F' : '#6c757d'}
    />
    <Text style={[styles.footerButtonText, isActive && styles.footerButtonTextActive]}>
      {text}
    </Text>
  </TouchableOpacity>
);

export default function MainMenuScreen({ onSelection, onBack }) {
  const [pressed, setPressed] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <AppLogo />
        <Text style={styles.title}>MARGDARSHAK</Text>
        <Text style={styles.subtitle}>Kumbh Mela Nashik</Text>

        <TouchableOpacity
          style={[
            styles.menuButton,
            pressed === 'Navigate' ? styles.orangeButton : styles.blueButton,
          ]}
          onPressIn={() => setPressed('Navigate')}
          onPressOut={() => setPressed(null)}
          onPress={() => onSelection && onSelection('Routes Navigation and Facilities')}
        >
          <Ionicons
            name="navigate-circle-outline"
            size={28}
            color="#fff"
            style={{ marginRight: 12 }}
          />
          <Text style={styles.menuText}>Routes Navigation and Facilities</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.menuButton,
            pressed === 'Explore' ? styles.orangeButton : styles.blueButton,
          ]}
          onPressIn={() => setPressed('Explore')}
          onPressOut={() => setPressed(null)}
          onPress={() => onSelection && onSelection('Explore Kumbh Mela Nashik')}
        >
          <Ionicons
            name="book-outline"
            size={28}
            color="#fff"
            style={{ marginRight: 12 }}
          />
          <Text style={styles.menuText}>Explore Kumbh Mela Nashik</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <FooterButton iconName="home" text="Home" isActive={true} onPress={() => {}} />
        <FooterButton iconName="call" text="Emergency" onPress={() => {}} />
        <FooterButton iconName="notifications" text="Notification" onPress={() => {}} />
        <FooterButton iconName="ellipsis-horizontal" text="More" onPress={() => {}} />
        <FooterButton iconName="person" text="Profile" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A192F' },
  header: { paddingTop: 60, paddingHorizontal: 20 },
  content: { alignItems: 'center', paddingHorizontal: 20, paddingTop: 10 },
  title: { color: '#fff', fontSize: 28, fontWeight: '700', marginTop: 10 },
  subtitle: { color: '#A8B2D1', marginBottom: 30 },
  menuButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
    justifyContent: 'center',
  },
  blueButton: { backgroundColor: '#13678A' },
  orangeButton: { backgroundColor: '#FF6600' },
  menuText: { color: '#fff', fontSize: 16, fontWeight: '700' },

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