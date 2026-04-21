import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import MenuScreen from '../screens/Menu';

export default function MenuRoute() {
  const params = useLocalSearchParams();
  const router = useRouter();
  
  const menu = params.menu ? JSON.parse(params.menu) : [];
  const name = params.name;

  const route = { params: { menu, name } };
  
  const navigation = {
    navigate: (screenName) => {
      if (screenName === 'Cart') {
        router.replace('/(tabs)/cart');
      } else {
        router.push(`/${screenName.toLowerCase()}`);
      }
    },
    goBack: () => router.back(),
  };

  return <MenuScreen route={route} navigation={navigation} />;
}
