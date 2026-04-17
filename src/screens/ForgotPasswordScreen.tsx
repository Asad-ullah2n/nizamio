import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SlideWraper from '../map/SlideWraper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../map/Input';
import OtpInput from '../map/OtpInput';
import App from '../map/map';
import AppButton from '../map/AppButton';

// 2. Define the data for the 4 Forgot Password screens
const forgotPasswordData = [
  {
    title: 'Forgot Password?',
    description: "Don't worry, it happens to the best of us.",
    image: require('../assets/forgotPass.png'),
  },
  {
    title: 'Check your email',
    description: 'We just sent an OTP to your registered email address',
    image: require('../assets/checkEmail.png'),
  },
  {
    title: 'Reset your password',
    description: 'Enter a new password to protect your account.',
    image: require('../assets/resetPass.png'),
  },
  {
    title: 'Reset successful',
    description: 'You can now log in to your account',
    image: require('../assets/resetSuccess.png'),
  },
];

type StepIndex = 0 | 1 | 2 | 3;

export default function ForgotPasswordFlow() {
  const [currentStep, setCurrentStep] = useState<StepIndex>(0);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => (prev + 1) as StepIndex);
    }
  };

  const handleFinish = () => {
    console.log('Navigate back to Login Screen!');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <View style={styles.stepContainer}>
            {/* 3. Drop your SlideWraper here and pass the step 0 data! */}
            <SlideWraper currentItem={forgotPasswordData[0]} />

            {/* Add your Custom TextInput for Email here */}
            <View style={{ flex: 1, width: '100%', marginTop: 20 }}>
              <Input
                placeholder="Enter your email"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.step0BottomRow}>
              <Text>Try another way</Text>
              <Text onPress={handleNext} style={styles.tempButton}>
                Next{' '}
              </Text>
            </View>
          </View>
        );

      case 1:
        return (
          <View style={styles.stepContainer}>
            {/* Pass step 1 data */}
            <SlideWraper currentItem={forgotPasswordData[1]} />

            <OtpInput />

            <Text onPress={handleNext} style={styles.tempFullButton}>
              Verify OTP
            </Text>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContainer}>
            <SlideWraper currentItem={forgotPasswordData[2]} />
            <Input placeholder="Enter new password" secureTextEntry />
            <AppButton title="Reset Password" onPress={handleNext} />
          </View>
        );

      case 3:
        return (
          <View style={[  styles.stepContainer, ]}>
            {/* Pass step 3 data */}
            <SlideWraper currentItem={forgotPasswordData[3]} />

            <AppButton title="Go to Login" onPress={handleFinish} />
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentWrapper}>{renderStepContent()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentWrapper: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  stepContainer: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
    justifyContent:'space-around'
  },
  step0BottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
    marginTop: 'auto',
  },
  tempButton: {
    backgroundColor: '#4A4AF7',
    color: 'white',
    padding: 15,
    borderRadius: 25,
    overflow: 'hidden',
  },
  tempFullButton: {
    backgroundColor: '#4A4AF7',
    color: 'white',
    padding: 15,
    borderRadius: 25,
    width: '100%',
    textAlign: 'center',
    overflow: 'hidden',
    marginTop: 'auto',
    marginBottom: 20,
  },
});
