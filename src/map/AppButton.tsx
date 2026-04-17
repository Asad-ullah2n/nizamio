import React from 'react';
import { Pressable, Text, StyleSheet,  } from 'react-native';

interface ButtonProps {
  onPress: () => void;
  title?: string;
  fontSize?: number;
}

const CustomButton = ({ onPress, title = "Get Started", fontSize = 16 }: ButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.buttonBase,
        {
          opacity: pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <Text style={[styles.text, { fontSize:fontSize }]}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  buttonBase: {
    backgroundColor: '#4A4AF7',
    height: 50,
    borderRadius: 22,
    width: '100%', 
    alignSelf: 'center', 
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default CustomButton;