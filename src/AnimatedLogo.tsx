// import React, { useEffect, useRef } from 'react';
// import { Animated, View, StyleSheet } from 'react-native';

// const AnimatedLogo = () => {
//   // Animation values
//   const scale = useRef(new Animated.Value(1)).current;
//   const scaleY = useRef(new Animated.Value(1)).current;
//   const openOpacity = useRef(new Animated.Value(1)).current;
//   const filledOpacity = useRef(new Animated.Value(0)).current;

// useEffect(() => {
//     Animated.sequence([
//       // 1. Initial slight delay
//       Animated.delay(500),

//       // 2. Zoom in slightly
//       Animated.timing(scale, {
//         toValue: 1.2, 
//         duration: 600,
//         useNativeDriver: true,
//       }),

//       // 3. NEW: Blink the Open Eyes!
//       Animated.sequence([
//         Animated.timing(scaleY, {
//           toValue: 0.1, // Close eyes
//           duration: 120,
//           useNativeDriver: true,
//         }),
//         Animated.timing(scaleY, {
//           toValue: 1, // Open eyes
//           duration: 120,
//           useNativeDriver: true,
//         }),
//       ]),

//       // Tiny pause after the blink
//       Animated.delay(200),

//       // 4. Crossfade from Open Eyes to Filled Eyes
//       Animated.parallel([
//         Animated.timing(openOpacity, {
//           toValue: 0,
//           duration: 300,
//           useNativeDriver: true,
//         }),
//         Animated.timing(filledOpacity, {
//           toValue: 1,
//           duration: 300,
//           useNativeDriver: true,
//         }),
//       ]),

//       // Delay before final blinks
//       Animated.delay(200),

//       // 5. First Blink (Filled Eyes)
//       Animated.sequence([
//         Animated.timing(scaleY, { toValue: 0.1, duration: 120, useNativeDriver: true }),
//         Animated.timing(scaleY, { toValue: 1, duration: 120, useNativeDriver: true }),
//       ]),

//       Animated.delay(100),

//       // 6. Second Blink (Filled Eyes)
//       Animated.sequence([
//         Animated.timing(scaleY, { toValue: 0.1, duration: 120, useNativeDriver: true }),
//         Animated.timing(scaleY, { toValue: 1, duration: 120, useNativeDriver: true }),
//       ]),
//     ]).start();
//   }, [scale, scaleY, openOpacity, filledOpacity]);

//   return (
//     <View style={styles.container}>
//       <Animated.View 
//         style={[
//           styles.iconWrapper, 
//           { transform: [{ scale: scale }, { scaleY: scaleY }] }
//         ]}
//       >
//         {/* Open Eyes Image */}
//         <Animated.Image
//           source={require('./assets/openeyes.png')} // Replace with your actual path
//           style={[styles.icon, { opacity: openOpacity }]}
//           resizeMode="contain"
//         />
        
//         {/* Filled Eyes Image */}
//         <Animated.Image
//           source={require('./assets/closedeyes.png')} // Replace with your actual path
//           style={[styles.icon, styles.absoluteIcon, { opacity: filledOpacity }]}
//           resizeMode="contain"
//         />
//       </Animated.View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF', 
//   },
//   iconWrapper: {
//     width: 200,
//     height: 100,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   icon: {
//     width: '100%',
//     height: '100%',
//   },
//   absoluteIcon: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//   },
// });

// export default AnimatedLogo;


import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet , Easing} from 'react-native';

const AnimatedLogo = () => {


   const iconScale = useRef(new Animated.Value(1)).current;
  const iconTranslateY = useRef(new Animated.Value(0)).current;
  
  // Open eyes start visible, Filled eyes start hidden
  const openOpacity = useRef(new Animated.Value(1)).current;
  const filledOpacity = useRef(new Animated.Value(0)).current;

  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    // 2. Define the Sequence
    Animated.sequence([
      Animated.delay(400),

      // Step 1: The Quick Pulse
      Animated.sequence([
        Animated.timing(iconScale, {
          toValue: 2,
          duration: 600,
          useNativeDriver: true,
          easing: Easing.in(Easing.elastic(0.8)),
        }),
        Animated.timing(iconScale, {
          toValue: 2.7,
          duration: 600,
          useNativeDriver: true,
           easing: Easing.in(Easing.elastic(0.8)),
        }),
        
      ]),

      // Step 2: Move Icon Up, Fade/Slide Text, Crossfade to Filled Eyes
      Animated.parallel([
        Animated.timing(iconTranslateY, {
          toValue: -15, 
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(textTranslateY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        // Smooth transition to filled eyes
        Animated.timing(openOpacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(filledOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),

      // Pause before blinking
      Animated.delay(150),

      // Step 3: First Blink (Instant Image Swap)
      Animated.parallel([
        Animated.timing(filledOpacity, { toValue: 1, duration: 0, useNativeDriver: true }),
        Animated.timing(openOpacity, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]),
      Animated.delay(150), // Eyes stay closed for 120ms
      Animated.parallel([
        Animated.timing(filledOpacity, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.timing(openOpacity, { toValue: 1, duration: 0, useNativeDriver: true }),
      ]),

      // Tiny pause between blinks
      Animated.delay(150),

      // Step 3: Second Blink (Quickly show Filled/Closed, then back to Open)
      Animated.parallel([
        Animated.timing(filledOpacity, { toValue: 1, duration: 0, useNativeDriver: true }),
        Animated.timing(openOpacity, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]),
      Animated.delay(150), // Eyes stay closed for 120ms
      Animated.parallel([
        // Animation correctly ends with Open Eyes visible!
        Animated.timing(filledOpacity, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.timing(openOpacity, { toValue: 1, duration: 0, useNativeDriver: true }),
      ]),

    ]).start();
  }, [iconScale, iconTranslateY, textTranslateY, textOpacity, openOpacity, filledOpacity]);

  return (
    <View style={styles.container}>
      
      {/* --- ICON WRAPPER --- */}
      <Animated.View 
        style={[
          styles.iconContainer,
          {
            transform: [
              { scale: iconScale },
              { translateY: iconTranslateY }
            ]
          }
        ]}
      >
        {/* Open Eyes */}
        <Animated.Image
          source={require('./assets/open-eyes.png')} 
          style={[styles.icon, { opacity: openOpacity }]}
          resizeMode="contain"
        />
        
        {/* Filled Eyes */}
        <Animated.Image
          source={require('./assets/filled-eyes.png')} 
          style={[styles.icon, styles.absolutePosition, { opacity: filledOpacity }]}
          resizeMode="contain"
        />
      </Animated.View>

      {/* --- BRAND TEXT WRAPPER --- */}
      <Animated.View
        style={[
          styles.textContainer,
          {
            opacity: textOpacity,
            transform: [{ translateY: textTranslateY }]
          }
        ]}
      >
        <Animated.Image
          source={require('./assets/nizamio-text.png')} 
          style={styles.brandText}
          resizeMode="contain"
        />
      </Animated.View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF', 
  },
  iconContainer: {
    width: 120, 
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  icon: {
    width: '100%',
    height: '100%',
  },
  absolutePosition: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  textContainer: {
    position: 'absolute',
    top: '55%', 
    width: 160, 
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  brandText: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
  }
});

export default AnimatedLogo;