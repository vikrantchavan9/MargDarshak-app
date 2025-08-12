import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import i18n from '../i18n'; // --- THIS LINE IS CORRECTED ---

// This component represents a single button for an origin city.
const OriginButton = ({ title, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

// This is the screen where the user selects where they are coming from.
export default function OriginScreen({ onSelectOrigin, onBack }) {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>‹ Back</Text>
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>{i18n.t('welcome')}</Text>
        <Text style={styles.subtitle}>{i18n.t('whereFrom')}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <OriginButton title={i18n.t('fromPune')} onPress={() => onSelectOrigin('Pune')} />
        <OriginButton title={i18n.t('fromMumbai')} onPress={() => onSelectOrigin('Mumbai')} />
        <OriginButton title={i18n.t('localResident')} onPress={() => onSelectOrigin('Local')} />
      </View>
    </SafeAreaView>
  );
}

// Styles for the OriginScreen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    padding: 10,
    zIndex: 1,
  },
  backButtonText: {
    color: '#007bff',
    fontSize: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginTop: 10,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '80%',
    alignSelf: 'center',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'center',
  },
});
