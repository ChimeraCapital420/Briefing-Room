import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import LoadingScreen from '../components/LoadingScreen';
import WelcomeScreen from '../components/WelcomeScreen';

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <LoadingScreen onLoadingComplete={handleLoadingComplete} />
      ) : (
        <WelcomeScreen />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});