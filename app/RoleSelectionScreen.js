import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import i18n from '../i18n'; // Go up one directory to find the config

// A reusable card component for our new role selection screen
const RoleCard = ({ image, title, description, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <Image source={image} style={styles.cardImage} />
    <View style={styles.cardTextContainer}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </View>
    <Ionicons name="chevron-forward" size={24} color="#292D32" />
  </TouchableOpacity>
);

export default function RoleSelectionScreen({ onRoleSelect, onBack }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Ionicons name="arrow-back" size={28} color="#292D32" />
        </TouchableOpacity>
        <Text style={styles.title}>{i18n.t('selectRole')}</Text>
      </View>
      <ScrollView contentContainerStyle={styles.cardContainer}>
        <RoleCard 
          title={i18n.t('journeyDevoteeTitle')}
          description={i18n.t('journeyDevoteeDesc')}
          onPress={() => onRoleSelect('Devotee')}
          image={{ uri: 'https://placehold.co/100x100/FFFBEB/333?text=Devotees' }}
        />
        <RoleCard 
          title={i18n.t('journeyLocalTitle')}
          description={i18n.t('journeyLocalDesc')}
          onPress={() => onRoleSelect('Local')}
          image={{ uri: 'https://placehold.co/100x100/EBF5FF/333?text=Traffic' }}
        />
        {/* VIP and Police/Volunteer options have been removed */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    marginRight: 15,
  },
  title: {
    fontFamily: 'Inter',
    fontWeight: '600',
    fontSize: 28,
    color: '#CB30E0', // Purple color from your design
  },
  cardContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#F8F9FA',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'Inter',
    fontWeight: '600',
    fontSize: 17,
    color: '#292D32',
    marginBottom: 5,
  },
  cardDescription: {
    fontFamily: 'Inter',
    fontSize: 14,
    color: '#6c757d',
  },
});
