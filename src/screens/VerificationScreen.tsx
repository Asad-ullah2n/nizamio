import React, { useState } from 'react';
import { StyleSheet, View, Text, Dimensions, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import VerifyOTPButton from '../map/VerifyOTPButton';
import OtpInput from '../map/OtpInput';
const { width } = Dimensions.get('window');

export default function VerificationScreen() {
  const [isOtpComplete, setIsOtpComplete] = useState(false);
  const [currentOtp, setCurrentOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOtpComplete = (code: string) => {
    console.log('User finished typing:', code);
    setIsOtpComplete(true);
  };

  const handleOtpChange = (code: string) => {
    setCurrentOtp(code);
    if (code.length < 4) {
      setIsOtpComplete(false);
    }
  };

  // 🔐 Verify
  const handleVerify = () => {
    console.log('Verifying with backend:', currentOtp);
    // Navigate to next screen here
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.illustrationContainer}>
        <View style={styles.topIllustration}>
          {/* Add your SVG or Image here later */}
          <Image
            source={require('../assets/otp.png')}
            style={{ width: width * 0.8, height: '100%' }}
            resizeMode="contain"
          />
        </View>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Enter OTP</Text>
        <Text style={styles.description}>
          A security code has been sent to your email. Please enter it below.
        </Text>
      </View>
      <OtpInput
        length={4}
        onOtpComplete={handleOtpComplete}
        onOtpChange={handleOtpChange}
      />

      <View style={styles.bottomBlock}>
        <VerifyOTPButton disabled={!isOtpComplete} onVerify={handleVerify} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  illustrationContainer: {
    width: '100%',
    aspectRatio: 1.5,
    marginTop: '20%',
    marginBottom: '10%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topIllustration: {
    // flex: 0.7,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  textContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: '10%',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: '8%',
    paddingHorizontal: 24,
  },
  inputField: {
    width: '20%',
    height: 50,
    borderBottomWidth: 1.5,
    borderBottomColor: '#000000',
    color: '#000000',
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
  },
  timerContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: '10%',
  },
  timerValue: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
    textAlign: 'center',
  },
  bottomBlock: {
    width: '100%',
    marginTop: 'auto',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  resendContainer: {
    marginBottom: 40,
    padding: 10,
    alignItems: 'center',
  },
  resendDisabled: {
    pointerEvents: 'none',
  },
  resendText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  resendTextDisabled: {
    color: '#AAAAAA',
  },
  resendAction: {
    fontWeight: 'bold',
    color: '#000000',
  },
  submitButton: {
    width: '100%',
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButtonActive: {
    backgroundColor: '#4A4AF7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  submitButtonDisabled: {
    backgroundColor: '#D3D3D3',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
