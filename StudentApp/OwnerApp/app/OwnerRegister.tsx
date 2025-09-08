// app/HostelOwnerRegistration.tsx

import * as DocumentPicker from 'expo-document-picker';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

const { width, height } = Dimensions.get('window');

export default function HostelOwnerRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    hostelName: '',
    email: '',
    registrationId: '',
    address: '',
  });

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; uri: string }>>([]);

  const handleSubmit = () => {
    if (
      !formData.fullName ||
      !formData.hostelName ||
      !formData.email ||
      !formData.registrationId ||
      !formData.address
    ) {
      Toast.show({ type: 'error', text1: 'Please fill all fields' });
      return;
    }
    if (uploadedFiles.length === 0) {
      Toast.show({ type: 'error', text1: 'Please upload at least one document' });
      return;
    }
    setIsSubmitted(true);
    Toast.show({
      type: 'success',
      text1: 'Application Submitted 📤',
      text2: 'Your hostel registration is pending admin verification.',
    });
  };

  const handleLogin = () => {
    if (!loginData.email || !loginData.password) {
      Toast.show({
        type: 'error',
        text1: 'Please enter both email and password',
      });
      return;
    }
    Toast.show({
      type: 'success',
      text1: 'Sign In Successful ✅',
      text2: 'Redirecting to your dashboard...',
    });
    setTimeout(() => {
      router.push('/HostelOwnerHome');
    }, 1500);
  };

  const handleFileUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/pdf',
          'image/png',
          'image/jpeg',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ],
      });

      if (result.type === 'success') {
        const isDuplicate = uploadedFiles.some((file) => file.uri === result.uri);
        if (!isDuplicate) {
          setUploadedFiles((prev) => [...prev, { name: result.name, uri: result.uri }]);
          Toast.show({
            type: 'success',
            text1: 'Document Uploaded ✅',
            text2: `${result.name} uploaded successfully.`,
          });
        } else {
          Toast.show({
            type: 'info',
            text1: 'File already uploaded',
          });
        }
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'File upload failed',
        text2: String(error),
      });
    }
  };

  if (isSubmitted) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.emoji}>⏳</Text>
        <Text style={styles.pendingTitle}>Verification Pending</Text>
        <Text style={styles.pendingDescription}>
          Your hostel registration has been submitted for admin verification. You'll receive login
          credentials once approved.
        </Text>
        <Text style={styles.disabledSignIn}>🔐 Sign In is disabled until verification is complete</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.roofShape} />
      <View style={styles.wallShape1} />
      <View style={styles.wallShape2} />

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.select({ ios: 0, android: 20 })}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContainer,
            showLogin && { justifyContent: 'center', minHeight: height },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {!showLogin ? (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>🏢 New Hostel Owner Registration</Text>

              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                value={formData.fullName}
                onChangeText={(text) => setFormData({ ...formData, fullName: text })}
                placeholder="Enter your full name"
                placeholderTextColor="#aaa"
              />

              <Text style={styles.label}>Hostel Name</Text>
              <TextInput
                style={styles.input}
                value={formData.hostelName}
                onChangeText={(text) => setFormData({ ...formData, hostelName: text })}
                placeholder="Enter hostel name"
                placeholderTextColor="#aaa"
              />

              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                keyboardType="email-address"
                placeholder="your.email@example.com"
                placeholderTextColor="#aaa"
                autoCapitalize="none"
              />

              <Text style={styles.label}>Government Registration ID</Text>
              <TextInput
                style={styles.input}
                value={formData.registrationId}
                onChangeText={(text) => setFormData({ ...formData, registrationId: text })}
                placeholder="Enter registration number"
                placeholderTextColor="#aaa"
              />

              <Text style={styles.label}>Upload Documents (PDF, PNG, JPG, Word)</Text>
              <TouchableOpacity style={styles.buttonOutline} onPress={handleFileUpload}>
                <Text style={styles.buttonOutlineText}>📎 Select File</Text>
              </TouchableOpacity>

              {uploadedFiles.length > 0 && (
                <FlatList
                  data={uploadedFiles}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item }) => <Text style={styles.fileItem}>📄 {item.name}</Text>}
                />
              )}

              <Text style={styles.label}>Hostel Address</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.address}
                onChangeText={(text) => setFormData({ ...formData, address: text })}
                multiline
                placeholder="Enter complete hostel address"
                placeholderTextColor="#aaa"
              />

              <TouchableOpacity style={styles.buttonPrimary} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Submit for Admin Verification 📤</Text>
              </TouchableOpacity>

              <Text style={styles.infoBox}>
                After submission, details will be sent to admin for manual verification. Login credentials will be provided after approval.
              </Text>

              <TouchableOpacity onPress={() => setShowLogin(true)}>
                <Text style={styles.linkText}>🔑 Already Verified? Sign In to Dashboard</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => router.push('/')} style={styles.backButton}>
                <Text style={styles.backButtonText}>⬅️ Back to Role Selection</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={[styles.card, styles.loginCard]}>
              <Text style={[styles.cardTitle, styles.loginTitle]}>🔑 Sign In</Text>

              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                value={loginData.email}
                onChangeText={(text) => setLoginData({ ...loginData, email: text })}
                keyboardType="email-address"
                placeholder="your.email@example.com"
                placeholderTextColor="#aaa"
                autoCapitalize="none"
              />

              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                value={loginData.password}
                onChangeText={(text) => setLoginData({ ...loginData, password: text })}
                secureTextEntry
                placeholder="Enter your password"
                placeholderTextColor="#aaa"
              />

              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                  <Text style={styles.loginButtonText}>Login 🚀</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.loginCancelButton} onPress={() => setShowLogin(false)}>
                  <Text style={styles.loginCancelText}>Cancel</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => router.push('/')} style={styles.backButton}>
                <Text style={styles.backButtonText}>⬅️ Back to Role Selection</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f0' },
  flexOne: { flex: 1 },
  scrollContainer: {
    padding: 20,
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff0f6',
  },
  emoji: { fontSize: 50 },
  pendingTitle: { fontSize: 22, fontWeight: 'bold', marginTop: 10, color: '#d9822b' },
  pendingDescription: { textAlign: 'center', fontSize: 14, color: '#555', marginTop: 10 },
  disabledSignIn: { marginTop: 20, fontSize: 12, color: '#d62828', textAlign: 'center' },

  roofShape: {
    position: 'absolute',
    top: -80,
    left: width / 2 - 100,
    width: 200,
    height: 200,
    backgroundColor: '#8B5E3C',
    transform: [{ rotate: '45deg' }],
    zIndex: 0,
    opacity: 0.15,
  },
  wallShape1: {
    position: 'absolute',
    width: width,
    height: 120,
    backgroundColor: '#8AB6A1',
    top: 0,
    left: 0,
    opacity: 0.08,
  },
  wallShape2: {
    position: 'absolute',
    width: width * 0.7,
    height: 120,
    backgroundColor: '#D9822B',
    bottom: 0,
    right: 0,
    opacity: 0.06,
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
    width: '100%',
    maxWidth: 450,
  },
  loginCard: {
    borderColor: '#D9822B',
    borderWidth: 1,
    backgroundColor: '#fdfaf4',
  },
  cardTitle: { fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 15, color: '#3E3E3E' },
  loginTitle: { color: '#D9822B' },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 5, color: '#3E3E3E' },
  input: {
    borderWidth: 1,
    borderColor: '#8AB6A1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    color: '#3E3E3E',
    backgroundColor: '#fff',
  },
  textArea: { height: 80, textAlignVertical: 'top' },
  buttonPrimary: {
    backgroundColor: '#8AB6A1',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  buttonOutline: {
    borderWidth: 1,
    borderColor: '#8AB6A1',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonOutlineText: {
    color: '#8AB6A1',
    fontWeight: '600',
    fontSize: 15,
  },
  fileItem: {
    fontSize: 14,
    color: '#3E3E3E',
    marginBottom: 5,
    marginLeft: 10,
  },
  infoBox: { fontSize: 13, color: '#666', marginTop: 15, textAlign: 'center' },
  linkText: {
    marginTop: 20,
    color: '#8AB6A1',
    fontWeight: '600',
    textAlign: 'center',
  },
  backButton: { marginTop: 30, alignSelf: 'center' },
  backButtonText: { color: '#D9822B', fontWeight: '700' },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#8AB6A1',
    paddingVertical: 10, // reduced from 15
    borderRadius: 8,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14, // reduced from 16
  },
  loginCancelButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderColor: '#D9822B',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10, // reduced from 15
    alignItems: 'center',
  },
  loginCancelText: {
    color: '#D9822B',
    fontWeight: '600',
    fontSize: 14, // reduced from 16
  },
});
