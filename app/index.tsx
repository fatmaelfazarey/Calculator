import { Stack } from 'expo-router';
import Calculator from './Components/Calculator';
import { SafeAreaView, StatusBar } from 'react-native';

export default function Index() {
  return (
    <>
      {/* <Stack.Screen options={{ title: "Calculator" }} />
      <Calculator /> */}
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <Calculator />
      </SafeAreaView>
    </>
  );
}


