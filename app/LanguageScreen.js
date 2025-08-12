import { Ionicons } from '@expo/vector-icons'; // Import the icon library
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { Path, Svg } from 'react-native-svg';

// An SVG icon for language selection, similar to your picture
const LanguageIcon = () => (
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

export default function LanguageScreen({ onSelectLanguage }) {
  const [selectedLanguage, setSelectedLanguage] = useState('en'); // Default to English

  return (
    <SafeAreaView style={styles.container}>
      <LanguageIcon />
      <Text style={styles.title}>Choose your Language</Text>
      
      <View style={styles.pickerContainer}>
        <RNPickerSelect
          onValueChange={(value) => setSelectedLanguage(value)}
          items={[
            { label: 'English', value: 'en' },
            { label: 'हिन्दी (Hindi)', value: 'hi' },
            { label: 'मराठी (Marathi)', value: 'mr' },
          ]}
          style={pickerSelectStyles}
          value={selectedLanguage}
          useNativeAndroidPickerStyle={false}
          Icon={() => {
            return <Ionicons name="chevron-down" size={24} color="gray" />;
          }}
        />
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => onSelectLanguage(selectedLanguage)}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginVertical: 30,
  },
  pickerContainer: {
    width: '100%',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#FF6600', // Saffron color
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 18,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 10,
    color: 'black',
    paddingRight: 30, // to ensure the text is never behind the icon
    backgroundColor: '#e9ecef', // Darker background color
  },
  inputAndroid: {
    fontSize: 18,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 10,
    color: 'black',
    paddingRight: 30, // to ensure the text is never behind the icon
    backgroundColor: '#e9ecef', // Darker background color
  },
  iconContainer: {
    top: 15,
    right: 15,
  },
});
