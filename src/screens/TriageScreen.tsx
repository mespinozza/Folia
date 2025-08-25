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

type TriageScreenNavigationProp = StackNavigationProp<AppStackParamList>;

export default function TriageScreen() {
  const navigation = useNavigation<TriageScreenNavigationProp>();

  const handleStartTriage = () => {
    Alert.alert(
      'Coming Soon!',
      'The full Triage system with guided photos, symptom checklist, and AI assessment is being built.',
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
        <Ionicons name="medical" size={64} color="#4ECDC4" />
        <Text style={styles.title}>Plant Triage</Text>
        <Text style={styles.description}>
          Get an AI-powered assessment of your plant's health with guided photo capture and symptom analysis.
        </Text>
        
        <TouchableOpacity style={styles.button} onPress={handleStartTriage}>
          <Ionicons name="camera" size={24} color="#FFFFFF" />
          <Text style={styles.buttonText}>Start Assessment</Text>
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
    backgroundColor: '#4ECDC4',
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
