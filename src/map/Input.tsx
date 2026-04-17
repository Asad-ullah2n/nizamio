// import React, { useState } from 'react';
// import { 
//   TextInput, 
//   StyleSheet, 
//   View, 
//   Dimensions, 
//   Platform 
// } from 'react-native';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');

// const Input = ({ placeholder = "Enter text...", ...props }) => {
//   const [isFocused, setIsFocused] = useState(false);

//   return (
//     <View style={styles.container}>
//       <TextInput
//         style={[
//           styles.input,
//           isFocused && styles.inputFocused // Highlight border on focus
//         ]}
//         placeholder={placeholder}
//         placeholderTextColor="#626262"
//         onFocus={() => setIsFocused(true)}
//         onBlur={() => setIsFocused(false)}
//         {...props}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     width: '100%',
//     alignItems: 'center',
//     // Positioned relatively instead of absolute Top: 330px
//     marginVertical: 15, 
//   },
//   input: {
//     // Figma Specs
//     width: '100%', // Responsive width (approx 367 on standard screens)
//     height: 53,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#E8E8E8', // Default border color
//     backgroundColor: '#F7F7F7',
    
    
//     // Padding Specs
//     paddingLeft: 20,
//     paddingRight: 35,
//     // Vertical padding adjusted to center text within the 53px height
//     paddingVertical: Platform.OS === 'ios' ? 0 : 0, 
    
//     // Gap & Alignment
//     fontSize: 16,
//     color: '#000',
//   },
//   inputFocused: {
//     borderColor: '#4A4AF7', // Matches your button color for consistency
//     borderWidth: 2,
//   },
// });

// export default Input;
import React, { useState, useRef, useEffect } from 'react';
import {
  TextInput,
  StyleSheet,
  View,
  Animated,
  Platform,
  TextInputProps,
} from 'react-native';

interface FloatingLabelInputProps extends TextInputProps {
  placeholder: string;
}

const Input: React.FC<FloatingLabelInputProps> = ({ 
  placeholder, 
  value = '', 
  onChangeText, 
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);
  
  // Animated value: 0 is centered, 1 is floating
  const animatedIsFocused = useRef(new Animated.Value(value !== '' ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedIsFocused, {
      toValue: (isFocused || value !== '') ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    position: 'absolute' as const,
    left: 20,
    // (Input Height 53 / 2) - (FontSize 16 / 2) is roughly 18.5
    // We adjust 'top' to 15 for a perfect visual center, moving to -10 when floating
    top: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [25, -10], 
    }),
    fontSize: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    color: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: ['#626262', '#4A4AF7'],
    }),
    zIndex: 1,
  };

  return (
    <View style={styles.container}>
      <Animated.Text 
        style={labelStyle}
        pointerEvents="none" // Allows clicks to pass through to the TextInput
      >
        {placeholder}
      </Animated.Text>
      <TextInput
        {...props}
        style={[
          styles.input,
          isFocused && styles.inputFocused
        ]}
        value={value}
        onChangeText={onChangeText}
        onFocus={(e) => {
          setIsFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          props.onBlur?.(e);
        }}
        placeholder="" // Keep empty to use our Animated.Text instead
        underlineColorAndroid="transparent"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex:1,
    width: '100%',
    marginVertical: 12,
    paddingTop: 10, // Space for the label when it floats up
  },
  input: {
    width: '100%',
    height: 53,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    backgroundColor: '#F7F7F7',
    paddingLeft: 20,
    paddingRight: 35,
    fontSize: 16,
    color: '#000',
    // Ensures text is centered vertically on Android
    textAlignVertical: 'center', 
    // Fixes vertical alignment on iOS
    paddingVertical: 0, 
  },
  inputFocused: {
    borderColor: '#4A4AF7',
    borderWidth: 2,
  },
});

export default Input;