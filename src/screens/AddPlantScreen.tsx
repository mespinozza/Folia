import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { AppStackParamList } from '../types';

type AddPlantScreenNavigationProp = StackNavigationProp<AppStackParamList>;

export default function AddPlantScreen() {
  const navigation = useNavigation<AddPlantScreenNavigationProp>();

  const handleAddPlant = () => {
    Alert.alert(
      'Coming Soon!',
      'The full Add Plant flow with photo ID, AR light mapping, and context inputs is being built. For now, this is a placeholder.',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="camera" size={64} color="#2E7D32" />
        <Text style={styles.title}>Add Plant</Text>
        <Text style={styles.description}>
          Take a photo of your plant for automatic identification, map light levels with AR, and provide care context.
        </Text>
        
        <TouchableOpacity style={styles.button} onPress={handleAddPlant}>
          <Ionicons name="camera" size={24} color="#FFFFFF" />
          <Text style={styles.buttonText}>Start Adding Plant</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#2E7D32',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
