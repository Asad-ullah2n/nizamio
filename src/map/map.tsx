

import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, PermissionsAndroid, Platform } from 'react-native';
import MapView, { Polyline, Marker } from 'react-native-maps';
import Geolocation from 'react-native-geolocation-service';
import BackgroundService from 'react-native-background-actions';

const sleep = (time) => new Promise((resolve) => setTimeout(resolve, time));

const backgroundOptions = {
  taskName: 'LocationTracking',
  taskTitle: 'Tracking Your Route',
  taskDesc: 'App is tracking your location in the background.',
  taskIcon: {
    name: 'ic_launcher',
    type: 'mipmap',
  },
  color: '#ff0000',
  parameters: { delay: 5000 },
};

export default function App() {
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [currentRegion, setCurrentRegion] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  console.log
(routeCoordinates)
  const requestLocationPermissions = async () => {
    if (Platform.OS !== 'android') return false;

    try {
      if (Platform.Version >= 33) {
        const NOTIFICATION_PERM = PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS || 'android.permission.POST_NOTIFICATIONS';
        
        const notifGranted = await PermissionsAndroid.request(NOTIFICATION_PERM);
        
        if (notifGranted !== PermissionsAndroid.RESULTS.GRANTED) {
          setErrorMsg('Notification permission required for background tracking.');
          return false;
        }
      }

      const fineGranted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'We need your location to track your movement.',
          buttonPositive: 'Allow',
        }
      );

      if (fineGranted !== PermissionsAndroid.RESULTS.GRANTED) {
        setErrorMsg('Foreground location permission denied.');
        return false;
      }

      if (Platform.Version >= 29) {
        await new Promise(resolve => setTimeout(resolve, 500));

        const bgGranted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
          {
            title: 'Background Tracking',
            message: 'Please select "Allow all the time" to track your route while the phone is locked.',
            buttonPositive: 'Open Settings',
          }
        );

        if (bgGranted !== PermissionsAndroid.RESULTS.GRANTED) {
          setErrorMsg('Background location permission denied.');
          return false;
        }
      }

      return true;
    } catch (err) {
      console.error('Permission Error:', err);
      return false;
    }
  };

  useEffect(() => {
    let watchId = null;

    const backgroundTask = async (taskData) => {
      await new Promise(async (resolve) => {
        watchId = Geolocation.watchPosition(
          position => {
            const { latitude, longitude } = position.coords;
            setRouteCoordinates(prev => [...prev, { latitude, longitude }]);
            setCurrentRegion({
              latitude,
              longitude,
              latitudeDelta: 0.005,
              longitudeDelta: 0.005,
            });
          },
          error => {
            console.error(error);
          },
          {
            enableHighAccuracy: true,
            distanceFilter: 1,
            interval: 1000,
            fastestInterval: 2000,
          }
        );

        while (BackgroundService.isRunning()) {
          await sleep(taskData.delay);
        }

        if (watchId !== null) Geolocation.clearWatch(watchId);
        resolve();
      });
    };

    const startTracking = async () => {
      const hasPermission = await requestLocationPermissions();
      if (!hasPermission) return;

      try {
        if (!BackgroundService.isRunning()) {
          await BackgroundService.start(backgroundTask, backgroundOptions);
        }
      } catch (e) {
        console.error('Failed to start background service:', e);
        setErrorMsg('Could not start background tracking.');
      }
    };

    startTracking();

    return () => {
      BackgroundService.stop();
    };
  }, []);

  if (errorMsg) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{errorMsg}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {currentRegion ? (
        <MapView
          style={styles.map}
          region={currentRegion}
          showsUserLocation={true}
        >
          <Polyline
            coordinates={routeCoordinates}
            strokeColor="#FF0000"
            strokeWidth={5}
            lineJoin="round"
          />
          {routeCoordinates?.length > 0 && (
            <Marker coordinate={routeCoordinates[0]} title="Start Point" />
          )}
        </MapView>
      ) : (
        <View style={styles.centered}>
          <Text>locatinssss</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { ...StyleSheet.absoluteFill },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: 'red', fontSize: 16, textAlign: 'center', margin: 20 },
});