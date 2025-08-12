import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Path, Svg } from 'react-native-svg';

// A simple SVG component for the app's logo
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

// A simple SVG for the temple silhouette at the bottom
const TempleSilhouette = () => (
    <Svg height="100" width="100%" viewBox="0 0 400 100" style={styles.silhouette}>
        <Path 
            d="M0 100 L400 100 L400 80 L380 80 L380 60 L360 60 L360 80 L340 80 L340 50 L320 50 L320 80 L300 80 L300 40 L280 40 L280 80 L260 80 L260 60 L240 60 L240 80 L220 80 L210 70 L200 60 L190 70 L180 80 L160 80 L160 50 L140 50 L140 80 L120 80 L120 40 L100 40 L100 80 L80 80 L80 60 L60 60 L60 80 L40 80 L40 50 L20 50 L20 80 L0 80 Z"
            fill="#333"
        />
    </Svg>
);


export default function SplashScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <AppLogo />
        <Text style={styles.title}>MargDarshak</Text>
        <Text style={styles.subtitle}>Kumbh Mela Nashik</Text>
        <ActivityIndicator size="large" color="#FF9933" style={{marginTop: 30}} />
      </View>
      <TempleSilhouette />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FF6600', // Saffron color
    marginTop: 20,
  },
  subtitle: {
    fontSize: 20,
    color: '#666',
  },
  silhouette: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  }
});
