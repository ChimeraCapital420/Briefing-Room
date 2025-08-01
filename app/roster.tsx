import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../constants/theme';
import { EXECUTIVES, Executive } from '../data/executives';
import ExecutiveModal from '../components/ExecutiveModal';
import MatrixBackground from '../components/MatrixBackground';

const { width } = Dimensions.get('window');

export default function ExecutiveRoster() {
  const [selectedExecutive, setSelectedExecutive] = useState<Executive | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleExecutivePress = (executive: Executive) => {
    setSelectedExecutive(executive);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedExecutive(null);
  };

  const renderExecutive = ({ item }: { item: Executive }) => {
    const isImageUrl = item.avatar.startsWith('http');
    
    return (
      <TouchableOpacity
        style={styles.executiveCard}
        onPress={() => handleExecutivePress(item)}
        activeOpacity={0.8}
      >
        <View style={styles.avatar}>
          {isImageUrl ? (
            <Image 
              source={{ uri: item.avatar }} 
              style={styles.avatarImage}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.avatarText}>{item.avatar}</Text>
          )}
        </View>
        <Text style={styles.executiveName}>{item.name}</Text>
        <Text style={styles.executiveTitle}>{item.title}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <MatrixBackground />
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>The Archer's Mark Capital Executive Team</Text>
        </View>

        <FlatList
          data={EXECUTIVES}
          renderItem={renderExecutive}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        />
      </Animated.View>

      <ExecutiveModal
        executive={selectedExecutive}
        visible={modalVisible}
        onClose={handleCloseModal}
      />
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
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  backButton: {
    marginRight: SPACING.lg,
  },
  backText: {
    fontSize: 16,
    fontFamily: FONTS.serif,
    color: COLORS.accent,
  },
  title: {
    fontSize: 28,
    fontFamily: FONTS.serifBold,
    color: COLORS.text,
    flex: 1,
    textAlign: 'center',
  },
  grid: {
    paddingHorizontal: SPACING.lg,
  },
  executiveCard: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 2,
    borderColor: COLORS.accent,
    padding: SPACING.lg,
    margin: SPACING.sm,
    alignItems: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.secondary,
    borderWidth: 2,
    borderColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  avatarImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  avatarText: {
    fontSize: 24,
  },
  executiveName: {
    fontSize: 16,
    fontFamily: FONTS.serifBold,
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  executiveTitle: {
    fontSize: 12,
    fontFamily: FONTS.serif,
    color: COLORS.accent,
    textAlign: 'center',
  },
});