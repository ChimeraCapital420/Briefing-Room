import React, { useEffect, useRef } from 'react';
import { View, Animated, Dimensions, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export default function AnimatedBackground() {
  const animValue1 = useRef(new Animated.Value(0)).current;
  const animValue2 = useRef(new Animated.Value(0)).current;
  const animValue3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createAnimation = (animValue: Animated.Value, duration: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(animValue, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration,
            useNativeDriver: true,
          }),
        ])
      );
    };

    const anim1 = createAnimation(animValue1, 3000);
    const anim2 = createAnimation(animValue2, 4000);
    const anim3 = createAnimation(animValue3, 5000);

    anim1.start();
    anim2.start();
    anim3.start();

    return () => {
      anim1.stop();
      anim2.stop();
      anim3.stop();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.node,
          styles.node1,
          {
            opacity: animValue1,
            transform: [
              {
                translateX: animValue1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, width * 0.3],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.node,
          styles.node2,
          {
            opacity: animValue2,
            transform: [
              {
                translateY: animValue2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, height * 0.4],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.node,
          styles.node3,
          {
            opacity: animValue3,
            transform: [
              {
                scale: animValue3.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1.5],
                }),
              },
            ],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.background,
  },
  node: {
    position: 'absolute',
    width: 2,
    height: 2,
    backgroundColor: COLORS.accent,
    borderRadius: 1,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  node1: {
    top: '20%',
    left: '10%',
  },
  node2: {
    top: '60%',
    right: '20%',
  },
  node3: {
    bottom: '30%',
    left: '50%',
  },
});