import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// ADDED PROPS: disabled and onVerify
export default function VerifyOTPButton({ disabled, onVerify }) {
  const buttonWidth = useRef(new Animated.Value(250)).current; 
  const textOpacity = useRef(new Animated.Value(1)).current;
  
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const successScale = useRef(new Animated.Value(0)).current; 

  const [isAnimating, setIsAnimating] = useState(false);

  const cornerX = (width / 2.5) + 20; 
  const cornerY = -(height / 1.2) + 100;

  const startAnimation = () => {
    // PREVENT animation if disabled or already running
    if (isAnimating || disabled) return; 
    setIsAnimating(true);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(buttonWidth, {
          toValue: 50,
          duration: 250,
          useNativeDriver: false, 
        }),
        Animated.timing(textOpacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: false, 
        }),
      ]),
      
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: cornerX,
          duration: 800,
          useNativeDriver: true, 
        }),
        Animated.timing(translateY, {
          toValue: cornerY,
          duration: 800,
          useNativeDriver: true, 
        }),
      ]),

      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true, 
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true, 
        }),
      ]),

      Animated.timing(buttonScale, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true, 
      }),

      Animated.spring(successScale, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true, 
      }),
    ]).start(() => {
      // TRIGGER THE PARENT FUNCTION WHEN ANIMATION FINISHES
      if (onVerify) {
        onVerify();
      }
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.successOuterCircle,
          { transform: [{ scale: successScale }] },
        ]}
      >
        <View style={styles.successInnerCircle}>
          <View style={styles.checkMark} />
        </View>
      </Animated.View>

      <Animated.View
        style={[
          styles.outerMovementWrapper,
          {
            transform: [
              { translateX: translateX },
              { translateY: translateY },
              { scale: buttonScale }
            ],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.innerButtonWrapper,
            { 
              width: buttonWidth,
              // DYNAMIC COLOR: Gray if disabled, Blue if ready
              backgroundColor: disabled ? '#D3D3D3' : '#4A4AF7' 
            },
          ]}
        >
          <Pressable 
            style={styles.pressableArea} 
            onPress={startAnimation}
            disabled={isAnimating || disabled}
          >
            <Animated.Text style={[styles.buttonText, { opacity: textOpacity }]}>
              Verify OTP
            </Animated.Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 54, // Fixed height to match your old button exactly
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerMovementWrapper: {
    position: 'absolute', 
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerButtonWrapper: {
    height: 54,
    borderRadius: 27,
    overflow: 'hidden', 
    elevation: 3, // Added shadow to match your design
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  pressableArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    position: 'absolute', 
    width: '100%', 
    textAlign: 'center',
  },
  successOuterCircle: {
    position: 'absolute',
    width: 80, 
    height: 80,
    borderRadius: 40,
    backgroundColor: '#00AA3930', 
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  successInnerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#00AA39', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkMark: {
    width: 15,
    height: 28,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: '#FFFFFF',
    borderBottomRightRadius: 2,
    transform: [
      { rotate: '45deg' },
      { translateY: -4 },
      { translateX: -2 }
    ],
  },
});