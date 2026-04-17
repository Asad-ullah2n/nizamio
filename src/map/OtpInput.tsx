import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';

// 1. Define strict types for the component props
interface OtpInputProps {
  length?: number;
  onOtpComplete?: (otp: string) => void;
  onOtpChange?: (otp: string) => void;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}

export default function OtpInput({
  length = 4,
  onOtpComplete,
  onOtpChange,
  containerStyle,
  inputStyle,
}: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  
  // 2. Type the ref array to expect TextInput instances or null
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    if (!/^\d*$/.test(text)) return;

    let newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (onOtpChange) onOtpChange(newOtp.join(''));

    const code = newOtp.join('');
    if (code.length === length && onOtpComplete) {
      onOtpComplete(code);
    }

    // Safely call focus() using optional chaining
    if (text !== '' && index < length - 1) {
      inputs.current[index + 1]?.focus();
    } else if (text === '' && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  // 3. Type the native keyboard event
  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (text: string) => {
    const cleanedText = text.replace(/\D/g, '');
    if (cleanedText.length >= length) {
      const newOtp = cleanedText.slice(0, length).split('');
      setOtp(newOtp);

      if (onOtpChange) onOtpChange(cleanedText.slice(0, length));
      if (onOtpComplete) onOtpComplete(cleanedText.slice(0, length));

      inputs.current[length - 1]?.focus();
    }
  };

  return (
    <View style={[styles.inputRow, containerStyle]}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => (inputs.current[index] = ref)}
          style={[styles.inputField, inputStyle]}
          keyboardType="number-pad"
          maxLength={length} 
          value={digit}
          onChangeText={(text: string) => {
            if (text.length > 1) {
              handlePaste(text);
            } else {
              handleChange(text, index);
            }
          }}
          onKeyPress={(e) => handleKeyPress(e, index)}
          selectTextOnFocus
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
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
});