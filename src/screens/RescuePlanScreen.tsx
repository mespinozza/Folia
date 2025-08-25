import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RescuePlanScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="heart" size={64} color="#4CAF50" />
        <Text style={styles.title}>Rescue Plan</Text>
        <Text style={styles.description}>
          Step-by-step recovery plans with day-based instructions and progress tracking coming soon!
        </Text>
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
  },
});
