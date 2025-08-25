import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { AppStackParamList } from '../types';

type HomeScreenNavigationProp = StackNavigationProp<AppStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const handleAddPlant = () => {
    navigation.navigate('AddPlant');
  };

  const handleTriage = () => {
    navigation.navigate('Triage', {});
  };

  const handleMapLight = () => {
    Alert.alert('AR Light Map', 'AR Light mapping feature coming soon!');
  };

  const handlePlantLooksBad = () => {
    navigation.navigate('Triage', {});
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Folia</Text>
          <Text style={styles.headerSubtitle}>Plant Care Assistant</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.actionGrid}>
            <TouchableOpacity style={styles.actionButton} onPress={handleAddPlant}>
              <Ionicons name="add-circle" size={32} color="#2E7D32" />
              <Text style={styles.actionText}>Add Plant</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={handlePlantLooksBad}>
              <Ionicons name="medical" size={32} color="#FF6B6B" />
              <Text style={styles.actionText}>Plant Looks Bad?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={handleMapLight}>
              <Ionicons name="sunny" size={32} color="#FFA726" />
              <Text style={styles.actionText}>Map Light</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={handleTriage}>
              <Ionicons name="clipboard" size={32} color="#5C6BC0" />
              <Text style={styles.actionText}>Triage</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Plant Overview */}
        <View style={styles.overview}>
          <Text style={styles.sectionTitle}>Your Plants</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Total Plants</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#4CAF50' }]}>0</Text>
              <Text style={styles.statLabel}>Healthy</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#FF6B6B' }]}>0</Text>
              <Text style={styles.statLabel}>Need Help</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#4ECDC4' }]}>0</Text>
              <Text style={styles.statLabel}>Recovering</Text>
            </View>
          </View>
        </View>

        {/* Welcome Message */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome to Folia!</Text>
          <Text style={styles.welcomeText}>
            Start by adding your first plant to get personalized care recommendations and health assessments.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    backgroundColor: '#2E7D32',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#C8E6C9',
  },
  quickActions: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  overview: {
    margin: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '22%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  welcomeSection: {
    margin: 16,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
