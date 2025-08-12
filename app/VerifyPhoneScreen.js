import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import i18n from '../i18n';
import { supabase } from '../supabaseClient';

export default function VerifyPhoneScreen({ signupData, onBack, onVerificationSuccess }) {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = async () => {
    if (!code || code.length < 6) {
      return Alert.alert("Invalid Code", "Please enter the full 6-digit code.");
    }
    setIsLoading(true);
    try {
      // Supabase: verify email OTP
      const { error } = await supabase.auth.verifyOtp({
        email: signupData.email,
        token: code,
        type: 'email',
      });
      if (error) {
        Alert.alert("Verification Failed", error.message);
      } else {
        Alert.alert(
          "Verification Successful!",
          "Your account has been verified. Please log in to continue.",
          [{ text: "OK", onPress: onVerificationSuccess }]
        );
      }
    } catch (error) {
      Alert.alert("Verification Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    try {
      // Supabase: resend email OTP
      const { error } = await supabase.auth.signInWithOtp({
        email: signupData.email,
      });
      if (error) {
        Alert.alert("Resend Failed", error.message);
      } else {
        Alert.alert("OTP Sent", "A new verification code has been sent to your email.");
      }
    } catch (error) {
      Alert.alert("Resend Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Ionicons name="arrow-back" size={28} color="#292D32" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{i18n.t('verifyEmailTitle') || "Verify Your Email"}</Text>
        <Text style={styles.subtitle}>{i18n.t('verifyEmailSubtitle') || "Enter the 6-digit code sent to your email."}</Text>
        <Text style={styles.phoneText}>{signupData.email}</Text>

        <TextInput
          style={styles.codeInput}
          keyboardType="number-pad"
          maxLength={6}
          onChangeText={setCode}
          value={code}
          placeholder="______"
        />

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>{i18n.t('didntReceiveCode')}</Text>
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resendLink}>{i18n.t('getNewOne')}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleVerify} disabled={isLoading}>
          {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitButtonText}>{i18n.t('verify')}</Text>}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingTop: 60, paddingHorizontal: 20 },
  backButton: { alignSelf: 'flex-start' },
  content: { flex: 1, padding: 30, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#292D32', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#6c757d', textAlign: 'center', marginTop: 10, marginBottom: 30 },
  phoneText: { fontSize: 18, fontWeight: '500', backgroundColor: '#F8F9FA', padding: 15, borderRadius: 10, marginBottom: 30 },
  codeInput: { width: 180, height: 60, borderWidth: 1, borderColor: '#ced4da', borderRadius: 10, textAlign: 'center', fontSize: 24, backgroundColor: '#F8F9FA', marginBottom: 20 },
  resendContainer: { flexDirection: 'row', marginBottom: 30 },
  resendText: { color: '#6c757d' },
  resendLink: { color: '#FF6600', fontWeight: 'bold', marginLeft: 5 },
  submitButton: { backgroundColor: '#FF6600', padding: 18, borderRadius: 10, alignItems: 'center', width: '100%' },
  submitButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
