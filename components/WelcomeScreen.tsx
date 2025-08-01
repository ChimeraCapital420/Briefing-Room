import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Image } from 'react-native';
import { router } from 'expo-router';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';
import MatrixBackground from './MatrixBackground';

export default function WelcomeScreen() {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Pulse animation for button
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();

    return () => pulseAnimation.stop();
  }, []);

  const handleBeginDialogue = () => {
    router.push('/chat');
  };

  const handleMeetExecutives = () => {
    router.push('/roster');
  };

  return (
    <View style={styles.container}>
      <MatrixBackground />
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Text style={styles.welcomeText}>
          Welcome to the Briefing Room.
        </Text>
        
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: 'https://d64gsuwffb70l.cloudfront.net/6888fea97902e5e5fd801df3_1754005618168_d215d13b.jpeg' }}
            style={styles.janusWelcomeAvatar}
            resizeMode="cover"
          />
        </View>
        
        <Text style={styles.introText}>
          I am Janus. I am ready when you are.
        </Text>
        
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            style={styles.beginButton}
            onPress={handleBeginDialogue}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Begin Dialogue</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
      
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.executiveButton}
          onPress={handleMeetExecutives}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Meet the Executive Team</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  avatarContainer: {
    marginVertical: SPACING.xl,
  },
  janusWelcomeAvatar: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 25,
  },
  welcomeText: {
    fontSize: 24,
    fontFamily: FONTS.serif,
    color: COLORS.accent,
    textAlign: 'center',
    marginBottom: SPACING.md,
    fontWeight: 'bold',
  },
  introText: {
    fontSize: 18,
    fontFamily: FONTS.serif,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xxl,
  },
  beginButton: {
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.accent,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: FONTS.serif,
    color: COLORS.accent,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  bottomSection: {
    paddingBottom: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
    alignItems: 'center',
  },
  executiveButton: {
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.accent,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
});