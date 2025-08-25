import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { AuthStackParamList } from '../types';

type WelcomeScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Welcome'>;

export default function WelcomeScreen() {
  const navigation = useNavigation<WelcomeScreenNavigationProp>();

  const handleGetStarted = () => {
    navigation.navigate('Onboarding');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo/Header Section */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="leaf" size={56} color="#2E7D32" />
          </View>
          <Text style={styles.appName}>Folia</Text>
          <Text style={styles.tagline}>Your AI-Powered Plant Care Assistant</Text>
        </View>

        {/* Features Section */}
        <View style={styles.featuresContainer}>
          <View style={styles.feature}>
            <Ionicons name="camera" size={28} color="#4CAF50" />
            <View style={styles.featureTextContainer}>
              <Text style={styles.featureTitle}>Smart Plant ID</Text>
              <Text style={styles.featureDescription}>
                Take a photo and get instant species identification
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons name="medical" size={28} color="#4ECDC4" />
            <View style={styles.featureTextContainer}>
              <Text style={styles.featureTitle}>Health Triage</Text>
              <Text style={styles.featureDescription}>
                AI-powered plant health assessment and recovery plans
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons name="sunny" size={28} color="#FFA726" />
            <View style={styles.featureTextContainer}>
              <Text style={styles.featureTitle}>AR Light Mapping</Text>
              <Text style={styles.featureDescription}>
                Find the perfect spot with augmented reality
              </Text>
            </View>
          </View>
        </View>

        {/* Benefits Section */}
        <View style={styles.benefitsContainer}>
          <Text style={styles.benefitsTitle}>Join thousands of plant parents who:</Text>
          <View style={styles.benefit}>
            <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
            <Text style={styles.benefitText}>Keep their plants healthier for longer</Text>
          </View>
          <View style={styles.benefit}>
            <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
            <Text style={styles.benefitText}>Learn proper plant care techniques</Text>
          </View>
          <View style={styles.benefit}>
            <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
            <Text style={styles.benefitText}>Save plants from common problems</Text>
          </View>
        </View>

        {/* Spacer to ensure content doesn't hide behind button */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Fixed Bottom CTA */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
          <Text style={styles.getStartedText}>Get Started</Text>
          <Ionicons name="arrow-forward" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <Text style={styles.disclaimer}>
          Free to start • No credit card required
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FFF8',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 20, // Extra padding at bottom for scrolling
  },
  header: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 20,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 6,
  },
  tagline: {
    fontSize: 14,
    color: '#388E3C',
    textAlign: 'center',
    lineHeight: 20,
  },
  featuresContainer: {
    paddingVertical: 16,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 3,
  },
  featureTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  featureDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 17,
  },
  benefitsContainer: {
    paddingVertical: 16,
  },
  benefitsTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 12,
    textAlign: 'center',
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  benefitText: {
    fontSize: 13,
    color: '#333',
    marginLeft: 10,
    flex: 1,
    lineHeight: 17,
  },
  bottomSpacer: {
    height: 120, // Space for the fixed bottom button
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F8FFF8',
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(46, 125, 50, 0.1)',
  },
  getStartedButton: {
    backgroundColor: '#2E7D32',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5.46,
    elevation: 9,
  },
  getStartedText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 8,
  },
  disclaimer: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
});
