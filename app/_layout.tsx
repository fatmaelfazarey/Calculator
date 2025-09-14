import { Stack } from "expo-router";
import Calculator from './Components/Calculator';
import { SafeAreaView, StatusBar } from 'react-native';

export default function RootLayout() {
  return (
    <>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
        <Calculator />
      </SafeAreaView>
    </>
  );
}
