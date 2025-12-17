import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { Region } from '../App';

type SunriseSunsetProps = {
    region: Region | null;
};

const API_KEY = process.env.EXPO_PUBLIC_API_URL;

type Post = {
  location: {
    name: string;
  };
  astronomy: {
    sunrise: string;
    sunset: string;
  };
};

export default function SunriseSunset({ region }: SunriseSunsetProps) {
    const [sunrise, setSunrise] = useState<string>('');
    const [sunset, setSunset] = useState<string>('');
    const [post, setPost] = useState<Post | null>(null);
    

    const fetchSunriseSunset = async ({ latitude, longitude }: Region) => {
        const url =
            'https://api.ipgeolocation.io/v2/astronomy' +
            '?apiKey=' + encodeURIComponent(API_KEY ?? '') +
            '&lat=' + encodeURIComponent(String(latitude ?? '')) +
            '&long=' + encodeURIComponent(String(longitude ?? ''));

        try {
            const res = await fetch(url);
            const data = await res.json()
            setPost(data);
            setSunrise(data.astronomy.sunrise);
            setSunset(data.astronomy.sunset);
            

            if (!res.ok) {
                console.error(`Network response was not ok: ${res.status} ${res.statusText}`);
                return;
            }
            
            
            

            console.log('Sunrise and sunset data fetched successfully');
        } catch (error) {
            console.error('Failed to fetch sunrise and sunset data', error);
            console.log('URL used for fetch:', url);
        }
    };

    useEffect(() => {
        if (region && (region.latitude || region.longitude)) {
            fetchSunriseSunset(region);
        }
    }, [region]);

    console.log('SunriseSunset component render, post data:', post);
    



    return (
        <>
            <Text>Latitude: {region?.latitude}</Text>
            <Text>Longitude: {region?.longitude} </Text>
            
            
            <Text> Sun will rise: {sunrise}</Text>
            <Text>Sun will set: {sunset}</Text>
            
            <Text>API KEY: </Text>
            <View>
                <Text style={{ color: '#ddd' }}>{API_KEY}</Text>
            </View>
            
        </>
    );
}