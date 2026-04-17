import { Image, StyleSheet, Text, View, ImageSourcePropType } from 'react-native';
import React from 'react';

// 1. Define what the currentItem object should look like
interface SlideWrapperProps {
  currentItem: {
    title: string;
    description: string;
    image: ImageSourcePropType;
  };
}

const SlideWraper = ({ currentItem }: SlideWrapperProps) => {
    console.log('currect item', currentItem);
    
  return (
    <View style={styles.sliderWrapper}>
      <View style={styles.slideContainer}>
        
        <View style={styles.imageContainer}>
          <Image
            source={currentItem.image}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{currentItem.title}</Text>
          <Text style={styles.description}>{currentItem.description}</Text>
        </View>

      </View>
    </View>
  );
};

export default SlideWraper;

const styles = StyleSheet.create({
  sliderWrapper: {
    width: '100%',
  },
  slideContainer: {
    alignItems: 'center',
  },
imageContainer: {
height:220,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginBottom:20
  },
  image: {
    flex: 1,       
    width: '60%'
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 15,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 22,
  },
});