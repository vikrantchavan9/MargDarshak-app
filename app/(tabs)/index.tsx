import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Linking, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Polyline } from 'react-native-maps';
import { supabase } from '../../supabaseClient';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [shahiMargRoute, setShahiMargRoute] = useState<{ latitude: number; longitude: number }[] | null>(null);

  useEffect(() => {
    const setupMap = async () => {
      try {
        // 1. Get User's Location
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission Denied', 'Permission to access location was denied.');
          setIsLoading(false);
          return;
        }
        const location = await Location.getCurrentPositionAsync({});
        setUserLocation(location.coords);

        // 2. Fetch the specific Pune Shahi Marg from Supabase
        const { data, error } = await supabase
          .from('routes')
          .select('googleMapsWaypoints')
          .eq('userType', 'Devotee')
          .eq('originCity', 'Pune')
          .eq('isAlternative', false)
          .limit(1)
          .single();

        if (error || !data) {
          Alert.alert("Route Not Found", "Could not find the Pune Shahi Marg in the database. Please check your data and Supabase table.");
        } else if (data.googleMapsWaypoints) {
          const coordinates = data.googleMapsWaypoints.split('|').map((coord: string) => {
            const [latitude, longitude] = coord.split(',');
            return { latitude: parseFloat(latitude), longitude: parseFloat(longitude) };
          });
          setShahiMargRoute(coordinates);
        }
      } catch (error) {
        console.error("Error setting up map: ", error);
        Alert.alert("Error", "Could not load map data. Check your Supabase connection and table structure.");
      } finally {
        setIsLoading(false);
      }
    };

    setupMap();
  }, []);

  const handleNavigate = () => {
    if (!shahiMargRoute || shahiMargRoute.length < 2) {
      Alert.alert("Data not ready", "Route data is not available yet.");
      return;
    }

    const origin = shahiMargRoute[0];
    const destination = shahiMargRoute[shahiMargRoute.length - 1];
    const waypoints = shahiMargRoute.slice(1, -1).map(c => `${c.latitude},${c.longitude}`).join('|');

    const url = `https://www.google.com/maps/dir/?api=1&origin=${origin.latitude},${origin.longitude}&destination=${destination.latitude},${destination.longitude}&waypoints=${waypoints}&travelmode=driving&dir_action=navigate`;

    Linking.openURL(url).catch(err => Alert.alert("Error", "Could not open Google Maps."));
  };

  if (isLoading || !userLocation) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6600" />
        <Text style={styles.loadingText}>Finding Your Location & Route...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        showsUserLocation={true}
      >
        {shahiMargRoute && (
          <Polyline
            coordinates={shahiMargRoute}
            strokeColor="#FF6600"
            strokeWidth={6}
          />
        )}
      </MapView>

      {shahiMargRoute && (
        <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.navigateButton} onPress={handleNavigate}>
                <Text style={styles.navigateButtonText}>Start Turn-by-Turn Navigation</Text>
            </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
  navigateButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  navigateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
