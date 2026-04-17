import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Pressable,
} from 'react-native';
import AppButton from '../map/AppButton';
import Input from '../map/Input';

const { width } = Dimensions.get('window');

export default function CreateAccount() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleCreateAccount = () => {
    console.log('Creating account with:', email, password);
  };

  return (
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Decorative Background Shape (Top Right Curve) */}
          <View style={styles.decorativeShape} />

          {/* Header Section */}
          <View style={styles.headerContainer}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Create an account so you can explore all{'\n'} the existing jobs
        
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.formContainer}>
            <Input
              placeholder="user@domain.com"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Input
              placeholder="password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <Input
              placeholder="confirm password"
              placeholderTextColor="#999"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />

            
          </View>

          {/* Action Section (Bottom) */}
          <View style={styles.actionContainer}>
            <AppButton title="Sign up" onPress={handleCreateAccount} />

            <Pressable style={({pressed}) => [
              styles.createAccountContainer,
              pressed && styles.opacity
            ]}>
              <Text style={styles.createAccountText}>Already have an account? Sign in</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
   
  },
  keyboardAvoidingView: {
    flex: 1,
     backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    // flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-around', // Pushes action container to the bottom
  },
  decorativeShape: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: width * 0.8,
    height: width * 0.8,
    backgroundColor: '#F5F5FF', // Subtle light blue/gray from the design
    borderRadius: 999,
    zIndex: -1, // Keep it behind everything
  },
  headerContainer: {
    marginTop: 80, // Adjust based on your preferred top spacing
    marginBottom: 40,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    color: '#333333',
    fontWeight: '500',
    lineHeight: 26,
  },
  formContainer: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    height: 56,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8E8E8', // Light gray border by default
  },
  inputFocused: {
    borderColor: '#4A4AF7', // Blue border when focused
    backgroundColor: '#F8F9FA', // Keep background same
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: 30,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '600',
  },
  actionContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 'auto', // Pushes this block down
    paddingTop: 40,
  },
  createAccountContainer: {
    marginTop: 24,
    padding: 10,
  },
  createAccountText: {
    fontSize: 14,
    color: '#4A4A4A',
    fontWeight: '600',
  },
  opacity: {
    opacity: 0.85,
  },
});
