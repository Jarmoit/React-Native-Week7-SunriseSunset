import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from 'react-native';
import { useEffect, useState, createContext } from 'react';
//import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import SunriseSunset from './components/SunriseSunset';

export type Region = {
  latitude: number;
  longitude: number;
}

export default function App() {
  const [location, setLocation] = useState<Region>({
  latitude: 65.0600,
  longitude: 25.4640
  })

const getCurrenLocation = async ():Promise<void> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log('Permission to access location was denied');
      return;
    }
    const currentLocation = await Location.getCurrentPositionAsync({accuracy: Location.Accuracy.High});
    setLocation({
      latitude: currentLocation.coords.latitude,
      longitude: currentLocation.coords.longitude,
      
    });
    
  } catch (error) {
    console.error('Failed to fetch the data from storage', error);
  }
}
useEffect(() => {
  getCurrenLocation();
}, []);


  return (
    <SafeAreaView style={styles.container}>
      <SunriseSunset region={location} />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
//<SunriseSunset latitude={location.latitude} longitude={location.longitude} />

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

