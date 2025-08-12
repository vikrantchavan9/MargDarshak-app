import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Path, Svg } from 'react-native-svg';
import i18n from '../i18n';

// The logo you provided
const AppLogo = () => (
    <Svg height="120" width="120" viewBox="0 0 100 100">
        <Path
          d="M50 10 C 25 10, 25 50, 50 50 C 75 50, 75 10, 50 10 Z"
          fill="#FF9933"
        />
        <Path
          d="M50 50 C 25 50, 25 90, 50 90 C 75 90, 75 50, 50 50 Z"
          fill="#13678A"
        />
        <Path
          d="M50 30 C 40 30, 40 50, 50 50 C 60 50, 60 30, 50 30 Z"
          fill="white"
        />
    </Svg>
);

// A reusable component for the footer buttons
const FooterButton = ({ iconName, text, isActive, onPress }) => (
    <TouchableOpacity style={styles.footerButton} onPress={onPress}>
        <Ionicons 
            name={isActive ? iconName : `${iconName}-outline`}
            size={24} 
            color={isActive ? '#0A192F' : '#8892B0'}
        />
        <Text style={[styles.footerButtonText, isActive && styles.footerButtonTextActive]}>{text}</Text>
    </TouchableOpacity>
);

export default function DestinationScreen({ onDestinationSelect }) {
  // --- NEW: State to track which button is being pressed ---
  const [pressedButton, setPressedButton] = useState(null);

  const handleFooterPress = (screen) => {
      if (screen === 'Home') return;
      Alert.alert("Coming Soon!", `The ${screen} screen is under development.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{i18n.t('welcomeToKumbh')}</Text>
        <AppLogo />
        <Text style={styles.subtitle}>{i18n.t('chooseDestination')}</Text>

        <TouchableOpacity 
          // --- UPDATED: Style now depends on the pressedButton state ---
          style={[
            styles.destinationButton, 
            pressedButton === 'Trimbakeshwar' ? styles.orangeButton : styles.blueButton
          ]}
          // --- UPDATED: Handlers for press in/out ---
          onPressIn={() => setPressedButton('Trimbakeshwar')}
          onPressOut={() => setPressedButton(null)}
          onPress={() => onDestinationSelect('Trimbakeshwar')}
        >
          <Text style={styles.destinationButtonText}>{i18n.t('destinationTrimbak')}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          // --- UPDATED: Style now depends on the pressedButton state ---
          style={[
            styles.destinationButton, 
            pressedButton === 'Ramkund' ? styles.orangeButton : styles.blueButton
          ]}
          // --- UPDATED: Handlers for press in/out ---
          onPressIn={() => setPressedButton('Ramkund')}
          onPressOut={() => setPressedButton(null)}
          onPress={() => onDestinationSelect('Ramkund')}
        >
          <Text style={styles.destinationButtonText}>{i18n.t('destinationRamkund')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <FooterButton 
            iconName="home" 
            text={i18n.t('footerHome')} 
            isActive={true}
            onPress={() => handleFooterPress('Home')}
        />
        <FooterButton 
            iconName="call" 
            text={i18n.t('footerEmergency')} 
            onPress={() => handleFooterPress('Emergency')}
        />
        <FooterButton 
            iconName="notifications" 
            text={i18n.t('footerNotification')} 
            onPress={() => handleFooterPress('Notification')}
        />
        <FooterButton 
            iconName="ellipsis-horizontal" 
            text={i18n.t('footerMore')} 
            onPress={() => handleFooterPress('More')}
        />
        <FooterButton 
            iconName="person" 
            text={i18n.t('footerProfile')} 
            onPress={() => handleFooterPress('Profile')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A192F',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 22,
    color: '#A8B2D1',
    marginTop: 30,
    marginBottom: 20,
  },
  destinationButton: {
    width: '90%',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  orangeButton: {
    backgroundColor: '#FF6600',
  },
  blueButton: {
    backgroundColor: '#13678A',
  },
  destinationButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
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
  footerButton: {
    alignItems: 'center',
  },
  footerButtonText: {
    color: '#6c757d',
    fontSize: 12,
  },
  footerButtonTextActive: {
      color: '#0A192F',
      fontWeight: '600',
  }
});
