import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import i18n from '../i18n';
import { supabase } from '../supabaseClient';

export default function AuthScreen({ userRole, onBack, onAuthSuccess, onSignupSuccess }) {
  const [authMode, setAuthMode] = useState('login');
  const [isLoading, setIsLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert("Error", "Please enter both email and password.");
    }
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        Alert.alert("Login Failed", error.message);
      } else {
        onAuthSuccess();
      }
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!email || !password || !fullName || !phoneNumber) {
      return Alert.alert("Error", "Please fill in all fields.");
    }
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone: phoneNumber,
            role: userRole || null,
          },
        },
      });
      if (error) {
        Alert.alert("Signup Failed", error.message);
      } else {
        Alert.alert("Signup Success", "Please check your email for a confirmation link.");
        onSignupSuccess && onSignupSuccess();
      }
    } catch (error) {
      Alert.alert("Signup Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Ionicons name="arrow-back" size={28} color="#292D32" />
            </TouchableOpacity>
          </View>

          <View style={styles.authContainer}>
            <View style={styles.toggleContainer}>
              <TouchableOpacity onPress={() => setAuthMode('login')}>
                <Text style={[styles.toggleText, authMode === 'login' && styles.toggleActive]}>{i18n.t('login')}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setAuthMode('signup')}>
                <Text style={[styles.toggleText, authMode === 'signup' && styles.toggleActive]}>{i18n.t('signup')}</Text>
              </TouchableOpacity>
            </View>
            <View style={[styles.underline, { left: authMode === 'login' ? '15%' : '65%' }]} />

            <Text style={styles.welcomeTitle}>{i18n.t('authWelcome')}</Text>
            <Text style={styles.welcomeSubtitle}>
              {authMode === 'login' ? i18n.t('loginToAccount') : i18n.t('signupToAccount')}
            </Text>

            {authMode === 'signup' && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{i18n.t('fullName')}</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder={i18n.t('enterName')} 
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{i18n.t('emailAddress')}</Text>
              <TextInput 
                style={styles.input} 
                placeholder={i18n.t('enterEmail')} 
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {authMode === 'signup' && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{i18n.t('phoneNumber')}</Text>
                <TextInput 
                  style={styles.input} 
                  placeholder="+91 000 000 0000" 
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                />
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{authMode === 'login' ? i18n.t('password') : i18n.t('createPassword')}</Text>
              <TextInput 
                style={styles.input} 
                placeholder={i18n.t('enterPassword')} 
                secureTextEntry 
                value={password}
                onChangeText={setPassword}
              />
            </View>
            
            {authMode === 'login' && (
                <TouchableOpacity>
                    <Text style={styles.forgotPassword}>{i18n.t('forgotPassword')}</Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity 
              style={styles.submitButton} 
              onPress={authMode === 'login' ? handleLogin : handleSignup}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitButtonText}>
                  {authMode === 'login' ? i18n.t('login') : i18n.t('signup')}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  authContainer: {
    padding: 30,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  toggleText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#BDBDBD',
  },
  toggleActive: {
    color: '#292D32',
  },
  underline: {
    height: 2,
    width: '20%',
    backgroundColor: '#292D32',
    alignSelf: 'flex-start',
    marginBottom: 40,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#292D32',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  forgotPassword: {
      textAlign: 'right',
      color: '#007bff',
      marginBottom: 30,
  },
  submitButton: {
    backgroundColor: '#FF6600',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});