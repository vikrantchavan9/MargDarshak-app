import { Tabs } from 'expo-router';
import React, { useEffect, useState } from 'react';
import i18n from './../i18n';
import AuthScreen from './AuthScreen';
import DestinationScreen from './DestinationScreen';
import FacilitiesScreen from './FacilitiesScreen'; // ✅ Added
import HighwaySelectionScreen from './HighwaySelectionScreen';
import LanguageScreen from './LanguageScreen';
import MainMenuScreen from './MainMenuScreen';
import SplashScreen from './SplashScreen';
import TransportSelectionScreen from './TransportSelectionScreen';
import VerifyPhoneScreen from './VerifyPhoneScreen';

export default function TabLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const [language, setLanguage] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [signupData, setSignupData] = useState(null);

  const [destination, setDestination] = useState(null);
  const [mainMenuSelection, setMainMenuSelection] = useState(null);
  const [transportMethod, setTransportMethod] = useState(null);
  const [selectedHighway, setSelectedHighway] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectLanguage = (lang) => {
    i18n.locale = lang;
    setLanguage(lang);
  };

  const handleSignupSuccess = (data) => {
    setSignupData({ ...data, userRole: 'Devotee' });
    setNeedsVerification(true);
  };

  const handleAuthSuccess = () => {
    setNeedsVerification(false);
    setIsAuthenticated(true);
  };

  // --- FLOW ---
  if (isLoading) return <SplashScreen />;

  if (!language) return <LanguageScreen onSelectLanguage={handleSelectLanguage} />;

  if (!isAuthenticated) {
    if (needsVerification) {
      return (
        <VerifyPhoneScreen
          signupData={signupData}
          onBack={() => setNeedsVerification(false)}
          onVerificationSuccess={handleAuthSuccess}
        />
      );
    }
    return (
      <AuthScreen
        userRole={'Devotee'}
        onBack={() => setLanguage(null)}
        onAuthSuccess={handleAuthSuccess}
        onSignupSuccess={handleSignupSuccess}
      />
    );
  }

  // Destination selection
  if (!destination) {
    return (
      <DestinationScreen
        onDestinationSelect={(dest) => {
          setDestination(dest);
          setMainMenuSelection(null);
          setTransportMethod(null);
          setSelectedHighway(null);
        }}
      />
    );
  }

  // Main menu selection
  if (!mainMenuSelection) {
    return (
      <MainMenuScreen
        onSelection={(selection) => {
          setMainMenuSelection(selection);
          setTransportMethod(null);
          setSelectedHighway(null);
        }}
        onBack={() => setDestination(null)}
      />
    );
  }

  // Transport selection
  if (
    (mainMenuSelection === 'Navigate' ||
     mainMenuSelection === 'Routes Navigation and Facilities') &&
    !transportMethod
  ) {
    return (
      <TransportSelectionScreen
        onBack={() => setMainMenuSelection(null)}
        onSelectTransport={(method) => {
          setTransportMethod(method);
          setSelectedHighway(null);
        }}
      />
    );
  }

  // Highway selection
  if (transportMethod === 'Highway' && !selectedHighway) {
    return (
      <HighwaySelectionScreen
        onBack={() => setTransportMethod(null)}
        onContinue={(highway) => {
          setSelectedHighway(highway);
        }}
      />
    );
  }

  // ✅ Facilities screen (after highway selection)
  if (transportMethod === 'Highway' && selectedHighway) {
    return (
      <FacilitiesScreen
        highwayName={selectedHighway}
        onBack={() => setSelectedHighway(null)}
      />
    );
  }

  // Main tabs
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        initialParams={{
          userRole: 'Devotee',
          destination,
          menuSelection: mainMenuSelection,
          transportMethod,
          highway: selectedHighway,
        }}
      />
    </Tabs>
  );
}