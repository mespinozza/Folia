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
import AsyncStorage from '@react-native-async-storage/async-storage';

interface OnboardingCompleteScreenProps {
  onComplete: () => void;
}

export default function OnboardingCompleteScreen({ onComplete }: OnboardingCompleteScreenProps) {
  const handleComplete = async () => {
    try {
      await AsyncStorage.setItem('onboardingComplete', 'true');
      onComplete();
    } catch (error) {
      console.error('Error saving onboarding status:', error);
      onComplete(); // Continue anyway
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Animation/Icon */}
        <View style={styles.successContainer}>
          <View style={styles.successCircle}>
            <Ionicons name="checkmark" size={48} color="#FFFFFF" />
          </View>
          <View style={styles.celebrationIcons}>
            <Ionicons name="leaf" size={24} color="#4CAF50" style={styles.celebrationIcon1} />
            <Ionicons name="flower" size={20} color="#E91E63" style={styles.celebrationIcon2} />
            <Ionicons name="sunny" size={22} color="#FFA726" style={styles.celebrationIcon3} />
          </View>
        </View>

        {/* Success Message */}
        <View style={styles.messageContainer}>
          <Text style={styles.title}>You're All Set!</Text>
          <Text style={styles.subtitle}>
            Folia is ready to help you become a better plant parent
          </Text>
        </View>

        {/* Next Steps */}
        <View style={styles.nextStepsContainer}>
          <Text style={styles.nextStepsTitle}>What you can do now:</Text>
          
          <View style={styles.nextStep}>
            <View style={styles.stepIcon}>
              <Ionicons name="add-circle" size={24} color="#2E7D32" />
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Add Your First Plant</Text>
              <Text style={styles.stepDescription}>
                Take a photo and let our AI identify the species
              </Text>
            </View>
          </View>

          <View style={styles.nextStep}>
            <View style={styles.stepIcon}>
              <Ionicons name="medical" size={24} color="#4ECDC4" />
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Check Plant Health</Text>
              <Text style={styles.stepDescription}>
                Use our triage system if any plants look unwell
              </Text>
            </View>
          </View>

          <View style={styles.nextStep}>
            <View style={styles.stepIcon}>
              <Ionicons name="sunny" size={24} color="#FFA726" />
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Map Light Levels</Text>
              <Text style={styles.stepDescription}>
                Find the perfect spots for your plants with AR
              </Text>
            </View>
          </View>
        </View>

        {/* Pro Tip */}
        <View style={styles.proTip}>
          <Ionicons name="bulb" size={20} color="#FFA726" />
          <Text style={styles.proTipText}>
            Pro tip: Enable notifications in Settings to never miss a watering!
          </Text>
        </View>

        {/* Additional Tips */}
        <View style={styles.additionalTips}>
          <Text style={styles.additionalTipsTitle}>Getting the most out of Folia:</Text>
          
          <View style={styles.tip}>
            <Ionicons name="camera" size={16} color="#4CAF50" />
            <Text style={styles.tipText}>
              Take clear, well-lit photos for better plant identification
            </Text>
          </View>
          
          <View style={styles.tip}>
            <Ionicons name="location" size={16} color="#2196F3" />
            <Text style={styles.tipText}>
              Use AR light mapping to find the perfect plant placement
            </Text>
          </View>
          
          <View style={styles.tip}>
            <Ionicons name="calendar" size={16} color="#9C27B0" />
            <Text style={styles.tipText}>
              Regular triage checks help catch problems early
            </Text>
          </View>
        </View>

        {/* Spacer to ensure content doesn't hide behind button */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Fixed Continue Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.continueButton} onPress={handleComplete}>
          <Text style={styles.continueButtonText}>Start Plant Journey</Text>
          <Ionicons name="arrow-forward" size={24} color="#FFFFFF" />
        </TouchableOpacity>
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
    paddingTop: 20,
    paddingBottom: 20,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    position: 'relative',
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  celebrationIcons: {
    position: 'absolute',
    width: 200,
    height: 200,
  },
  celebrationIcon1: {
    position: 'absolute',
    top: 20,
    right: 40,
    transform: [{ rotate: '15deg' }],
  },
  celebrationIcon2: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    transform: [{ rotate: '-20deg' }],
  },
  celebrationIcon3: {
    position: 'absolute',
    top: 40,
    left: 20,
    transform: [{ rotate: '25deg' }],
  },
  messageContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  nextStepsContainer: {
    paddingVertical: 24,
  },
  nextStepsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 16,
  },
  nextStep: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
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
  stepIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F7F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  proTip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA726',
    marginTop: 16,
  },
  proTipText: {
    fontSize: 14,
    color: '#E65100',
    marginLeft: 12,
    flex: 1,
    lineHeight: 18,
  },
  additionalTips: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  additionalTipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 12,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
    flex: 1,
    lineHeight: 18,
  },
  bottomSpacer: {
    height: 100, // Space for the fixed bottom button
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
  continueButton: {
    backgroundColor: '#2E7D32',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5.46,
    elevation: 9,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 8,
  },
});
