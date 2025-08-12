import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Path, Svg } from 'react-native-svg';

// Logo
const AppLogo = () => (
  <Svg height="60" width="60" viewBox="0 0 100 100">
    <Path d="M50 10 C 25 10, 25 50, 50 50 C 75 50, 75 10, 50 10 Z" fill="#FF9933" />
    <Path d="M50 50 C 25 50, 25 90, 50 90 C 75 90, 75 50, 50 50 Z" fill="#13678A" />
    <Path d="M50 30 C 40 30, 40 50, 50 50 C 60 50, 60 30, 50 30 Z" fill="white" />
  </Svg>
);

const FooterButton = ({ iconName, text, isActive, onPress }) => (
  <TouchableOpacity style={styles.footerButton} onPress={onPress}>
    <Ionicons
      name={isActive ? iconName : `${iconName}-outline`}
      size={22}
      color={isActive ? '#0A192F' : '#8892B0'}
    />
    <Text style={[styles.footerButtonText, isActive && styles.footerButtonTextActive]}>
      {text}
    </Text>
  </TouchableOpacity>
);

export default function TransportSelectionScreen({ onBack, onSelectTransport }) {
  const [selected, setSelected] = useState(null);
  const [pressed, setPressed] = useState(null);

  const transportOptions = [
    { id: 'Highway', label: 'By Highway', sub: '(Car, Bus, Private Vehicle)', icon: 'car-outline' },
    { id: 'Train', label: 'By Train', sub: '', icon: 'train-outline' },
    { id: 'Plane', label: 'By Plane', sub: '', icon: 'airplane-outline' },
    { id: 'InsideNashik', label: 'Inside Nashik', sub: '', icon: 'business-outline' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* logo & app name */}
      <View style={styles.logoContainer}>
        <AppLogo />
        <Text style={styles.appName}>MARGDARSHAK</Text>
      </View>

      <Text style={styles.title}>How are you coming to Kumbh Mela?</Text>

      {/* transport options */}
      <View style={styles.options}>
        {transportOptions.map((t) => {
          const isSelected = selected === t.id;
          const isPressed = pressed === t.id;
          return (
            <TouchableOpacity
              key={t.id}
              style={[
                styles.optionButton,
                isPressed || isSelected ? styles.orangeButton : styles.blueButton
              ]}
              onPressIn={() => setPressed(t.id)}
              onPressOut={() => setPressed(null)}
              onPress={() => {
                setSelected(t.id);
                if (typeof onSelectTransport === 'function') {
                  onSelectTransport(t.id);
                }
              }}
            >
              <Ionicons name={t.icon} size={26} color="#fff" style={{ marginRight: 12 }} />
              <View>
                <Text style={styles.optionText}>{t.label}</Text>
                {t.sub ? <Text style={styles.subText}>{t.sub}</Text> : null}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* footer pinned */}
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
  logoContainer: { alignItems: 'center', marginBottom: 14 },
  appName: { color: '#fff', fontSize: 20, fontWeight: '700', marginTop: 8, letterSpacing: 2 },
  title: { color: '#fff', fontSize: 18, textAlign: 'center', marginVertical: 12, fontWeight: '600' },
  options: { paddingHorizontal: 16, paddingBottom: 90 },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  blueButton: { backgroundColor: '#13678A' },
  orangeButton: { backgroundColor: '#FF6600' },
  optionText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  subText: { color: '#fff', fontSize: 13, opacity: 0.9 },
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