import React, { useEffect, useRef } from 'react';
import { View, Animated, Dimensions, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export default function MatrixBackground() {
  const nodes = useRef(Array.from({ length: 12 }, (_, i) => ({
    id: i,
    animValue: new Animated.Value(0),
    x: Math.random() * width,
    y: Math.random() * height,
  }))).current;

  const lines = useRef(Array.from({ length: 8 }, (_, i) => ({
    id: i,
    animValue: new Animated.Value(0),
    opacity: new Animated.Value(0),
  }))).current;

  useEffect(() => {
    // Animate nodes
    nodes.forEach((node, index) => {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(node.animValue, {
            toValue: 1,
            duration: 2000 + index * 300,
            useNativeDriver: true,
          }),
          Animated.timing(node.animValue, {
            toValue: 0,
            duration: 2000 + index * 300,
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
    });

    // Animate connecting lines
    lines.forEach((line, index) => {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(line.opacity, {
            toValue: 0.6,
            duration: 3000 + index * 500,
            useNativeDriver: true,
          }),
          Animated.timing(line.opacity, {
            toValue: 0.1,
            duration: 3000 + index * 500,
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
    });

    return () => {
      nodes.forEach(node => node.animValue.stopAnimation());
      lines.forEach(line => line.opacity.stopAnimation());
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Connecting Lines */}
      {lines.map((line, index) => (
        <Animated.View
          key={`line-${line.id}`}
          style={[
            styles.line,
            {
              opacity: line.opacity,
              left: (index * width) / 8,
              top: (index * height) / 8,
              transform: [
                {
                  rotate: `${index * 45}deg`,
                },
              ],
            },
          ]}
        />
      ))}

      {/* Data Nodes */}
      {nodes.map((node, index) => (
        <Animated.View
          key={`node-${node.id}`}
          style={[
            styles.node,
            {
              left: node.x,
              top: node.y,
              opacity: node.animValue,
              transform: [
                {
                  scale: node.animValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.5, 1.2],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.nodeCore} />
          <View style={styles.nodeGlow} />
        </Animated.View>
      ))}

      {/* Subtle Grid Pattern */}
      <View style={styles.grid}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View key={`grid-v-${i}`} style={[styles.gridLine, styles.verticalLine, { left: (i * width) / 20 }]} />
        ))}
        {Array.from({ length: 30 }).map((_, i) => (
          <View key={`grid-h-${i}`} style={[styles.gridLine, styles.horizontalLine, { top: (i * height) / 30 }]} />
        ))}
      </View>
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
    width: 8,
    height: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nodeCore: {
    width: 4,
    height: 4,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
  },
  nodeGlow: {
    position: 'absolute',
    width: 8,
    height: 8,
    backgroundColor: COLORS.accent,
    borderRadius: 4,
    opacity: 0.3,
  },
  line: {
    position: 'absolute',
    width: 100,
    height: 1,
    backgroundColor: COLORS.accent,
  },
  grid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: COLORS.accent,
    opacity: 0.05,
  },
  verticalLine: {
    width: 1,
    height: '100%',
  },
  horizontalLine: {
    width: '100%',
    height: 1,
  },
});