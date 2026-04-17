import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Dimensions,
  FlatList,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../map/AppButton';

const { width } = Dimensions.get('window');

const onboardingData = [
  {
    id: '1',
    title: 'Track Everything Easily',
    description: 'Manage sales, purchases, and inventory in one place.',
    image: require('../assets/onboard1.png'),
  },
  {
    id: '2',
    title: 'Smart Reports',
    description: 'View profit, expenses, and daily summaries instantly.',
    image: require('../assets/onboard2.png'),
  },
  {
    id: '3',
    title: 'Stay Organized',
    description: 'Manage customers, suppliers, and payments from your phone.',
    image: require('../assets/onboard3.png'),
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slidesRef = useRef(null);

  // This function updates the active dot when the user physically swipes
  const viewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems && viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      // Programmatically scroll to the next slide
      slidesRef?.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      console.log('Navigate to Main App / Login');
    }
  };

  const handleSkip = () => {
    console.log('Skipped! Navigate to Main App / Login');
  };

  // The layout for a single slide
  const renderItem = ({ item }: any) => {
    return (
      <View style={styles.slideContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={item.image}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.sliderWrapper}>
        <FlatList
          data={onboardingData}
          renderItem={renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          bounces={false}
          keyExtractor={item => item.id}
          onViewableItemsChanged={viewableItemsChanged}
          viewabilityConfig={viewConfig}
          ref={slidesRef}
        />
      </View>

      {/* Bottom Interface (Dots and Buttons stay fixed at the bottom) */}
      <View style={styles.bottomWrapper}>
        {/* Pagination Indicators */}
        <View style={styles.paginationContainer}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>

        {/* Navigation Buttons */}
        <View style={styles.bottomContainer}>
          {currentIndex != onboardingData.length - 1 && (
            <Pressable
              style={({ pressed }) => [
                styles.skipButton,
                pressed && styles.opacity,
              ]}
              onPress={handleSkip}
            >
              <Text style={styles.skipText}>skip</Text>
            </Pressable>
          )}

          {currentIndex === onboardingData.length - 1 ? (
            <AppButton title="Get Started" onPress={handleNext} fontSize={16} />
          ) : (
            <Pressable
              style={({ pressed }) => [
                styles.nextButton,
                pressed && styles.opacity,
              ]}
              onPress={handleNext}
            >
              <Text style={styles.nextButtonText}>
                {currentIndex === onboardingData.length - 1
                  ? 'Start'
                  : 'Next >'}
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  sliderWrapper: {
    flex: 3, // Takes up the top 3/4ths of the screen
  },
  slideContainer: {
    width: width, // CRITICAL: Each slide must be exactly the width of the screen for paging to work
    alignItems: 'center',
  },
  imageContainer: {
    flex: 0.7,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 40,
  },
  image: {
    width: width * 0.8,
    height: '100%',
  },
  textContainer: {
    flex: 0.3,
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 20,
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
  bottomWrapper: {
    flex: 1, // Takes up the bottom 1/4th of the screen
    justifyContent: 'flex-end',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  dot: {
    height: 10,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  activeDot: {
    width: 32,
    backgroundColor: '#5344FF',
    height: 10,
  },
  inactiveDot: {
    width: 8,
    backgroundColor: '#E0E0E0',
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 20,
  },
  skipButton: {
    padding: 10,
  },
  skipText: {
    fontSize: 16,
    color: '#999999',
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#5344FF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 25,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  opacity: {
    opacity: 0.85,
  },
});
