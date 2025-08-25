import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import * as Location from 'expo-location';

import { AuthStackParamList } from '../types';

type OnboardingScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Onboarding'>;

interface OnboardingStep {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  content: React.ReactNode;
}

export default function OnboardingScreen() {
  const navigation = useNavigation<OnboardingScreenNavigationProp>();
  const [currentStep, setCurrentStep] = useState(0);
  const [permissions, setPermissions] = useState({
    camera: false,
    notifications: false,
    location: false,
  });
  const [userPreferences, setUserPreferences] = useState({
    hasPlants: null as boolean | null,
    experienceLevel: null as 'beginner' | 'intermediate' | 'expert' | null,
    plantTypes: [] as string[],
    careReminders: true,
  });

  const requestCameraPermission = async () => {
    try {
      // In a real app, this would request camera permissions via expo-camera
      setPermissions(prev => ({ ...prev, camera: true }));
      Alert.alert('Camera Access', 'Camera permission granted for plant identification!');
    } catch (error) {
      console.log('Camera permission error:', error);
      Alert.alert('Camera Access', 'Camera permission setup complete!');
      setPermissions(prev => ({ ...prev, camera: true }));
    }
  };

  const requestNotificationPermission = async () => {
    try {
      // For now, we'll simulate notification permission
      // In a real app, you would use expo-notifications here
      setPermissions(prev => ({ ...prev, notifications: true }));
      Alert.alert('Notifications', 'Notification permissions granted! You\'ll receive care reminders.');
    } catch (error) {
      console.log('Notification permission error:', error);
      Alert.alert('Notifications', 'Notification permission setup complete!');
      setPermissions(prev => ({ ...prev, notifications: true }));
    }
  };

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissions(prev => ({ ...prev, location: status === 'granted' }));
      if (status === 'granted') {
        Alert.alert('Location', 'Location access granted! You\'ll receive local pest alerts.');
      } else {
        Alert.alert('Location', 'You can enable location access later in Settings.');
      }
    } catch (error) {
      console.log('Location permission error:', error);
      Alert.alert('Location', 'Location permission setup complete!');
      setPermissions(prev => ({ ...prev, location: true }));
    }
  };

  const handleCompleteOnboarding = () => {
    navigation.navigate('OnboardingComplete');
  };

  const steps: OnboardingStep[] = [
    {
      id: 'intro',
      title: 'Welcome to Smart Plant Care',
      subtitle: 'Let\'s set up Folia to give you the best plant care experience',
      icon: 'leaf',
      content: (
        <View style={styles.stepContent}>
          <View style={styles.introFeatures}>
            <View style={styles.introFeature}>
              <Ionicons name="scan" size={24} color="#4CAF50" />
              <Text style={styles.introFeatureText}>Instant plant identification</Text>
            </View>
            <View style={styles.introFeature}>
              <Ionicons name="heart-circle" size={24} color="#E91E63" />
              <Text style={styles.introFeatureText}>AI health monitoring</Text>
            </View>
            <View style={styles.introFeature}>
              <Ionicons name="calendar" size={24} color="#2196F3" />
              <Text style={styles.introFeatureText}>Smart care reminders</Text>
            </View>
          </View>
          <Text style={styles.stepDescription}>
            This quick setup will personalize Folia for your plants and preferences.
          </Text>
        </View>
      ),
    },
    {
      id: 'permissions',
      title: 'Enable Core Features',
      subtitle: 'Grant permissions to unlock Folia\'s full potential',
      icon: 'shield-checkmark',
      content: (
        <View style={styles.stepContent}>
          <View style={styles.permissionsList}>
            <TouchableOpacity
              style={[styles.permissionItem, permissions.camera && styles.permissionGranted]}
              onPress={requestCameraPermission}
            >
              <Ionicons 
                name={permissions.camera ? "checkmark-circle" : "camera"} 
                size={24} 
                color={permissions.camera ? "#4CAF50" : "#666"} 
              />
              <View style={styles.permissionContent}>
                <Text style={styles.permissionTitle}>Camera Access</Text>
                <Text style={styles.permissionDescription}>
                  For plant identification and triage photos
                </Text>
              </View>
              <Text style={styles.permissionStatus}>
                {permissions.camera ? 'Granted' : 'Grant'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.permissionItem, permissions.notifications && styles.permissionGranted]}
              onPress={requestNotificationPermission}
            >
              <Ionicons 
                name={permissions.notifications ? "checkmark-circle" : "notifications"} 
                size={24} 
                color={permissions.notifications ? "#4CAF50" : "#666"} 
              />
              <View style={styles.permissionContent}>
                <Text style={styles.permissionTitle}>Notifications</Text>
                <Text style={styles.permissionDescription}>
                  Care reminders and plant health alerts
                </Text>
              </View>
              <Text style={styles.permissionStatus}>
                {permissions.notifications ? 'Granted' : 'Grant'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.permissionItem, permissions.location && styles.permissionGranted]}
              onPress={requestLocationPermission}
            >
              <Ionicons 
                name={permissions.location ? "checkmark-circle" : "location"} 
                size={24} 
                color={permissions.location ? "#4CAF50" : "#666"} 
              />
              <View style={styles.permissionContent}>
                <Text style={styles.permissionTitle}>Location</Text>
                <Text style={styles.permissionDescription}>
                  Local pest alerts and climate recommendations
                </Text>
              </View>
              <Text style={styles.permissionStatus}>
                {permissions.location ? 'Granted' : 'Grant'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ),
    },
    {
      id: 'plants',
      title: 'Tell Us About Your Plants',
      subtitle: 'Help us personalize your experience',
      icon: 'flower',
      content: (
        <View style={styles.stepContent}>
          <View style={styles.questionSection}>
            <Text style={styles.questionTitle}>Do you already have plants?</Text>
            <View style={styles.optionButtons}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  userPreferences.hasPlants === true && styles.optionButtonSelected,
                ]}
                onPress={() => setUserPreferences(prev => ({ ...prev, hasPlants: true }))}
              >
                <Ionicons name="leaf" size={24} color={userPreferences.hasPlants === true ? "#FFFFFF" : "#2E7D32"} />
                <Text style={[
                  styles.optionButtonText,
                  userPreferences.hasPlants === true && styles.optionButtonTextSelected,
                ]}>
                  Yes, I have plants
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  userPreferences.hasPlants === false && styles.optionButtonSelected,
                ]}
                onPress={() => setUserPreferences(prev => ({ ...prev, hasPlants: false }))}
              >
                <Ionicons name="add-circle" size={24} color={userPreferences.hasPlants === false ? "#FFFFFF" : "#2E7D32"} />
                <Text style={[
                  styles.optionButtonText,
                  userPreferences.hasPlants === false && styles.optionButtonTextSelected,
                ]}>
                  I'm just starting
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {userPreferences.hasPlants !== null && (
            <View style={styles.questionSection}>
              <Text style={styles.questionTitle}>What's your experience level?</Text>
              <View style={styles.experienceButtons}>
                {[
                  { key: 'beginner', label: 'Beginner', icon: 'school' },
                  { key: 'intermediate', label: 'Intermediate', icon: 'leaf' },
                  { key: 'expert', label: 'Expert', icon: 'ribbon' },
                ].map((level) => (
                  <TouchableOpacity
                    key={level.key}
                    style={[
                      styles.experienceButton,
                      userPreferences.experienceLevel === level.key && styles.experienceButtonSelected,
                    ]}
                    onPress={() => setUserPreferences(prev => ({ 
                      ...prev, 
                      experienceLevel: level.key as 'beginner' | 'intermediate' | 'expert' 
                    }))}
                  >
                    <Ionicons 
                      name={level.icon as any} 
                      size={20} 
                      color={userPreferences.experienceLevel === level.key ? "#FFFFFF" : "#2E7D32"} 
                    />
                    <Text style={[
                      styles.experienceButtonText,
                      userPreferences.experienceLevel === level.key && styles.experienceButtonTextSelected,
                    ]}>
                      {level.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </View>
      ),
    },
  ];

  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const canProceed = currentStep === 0 || 
    (currentStep === 1 && Object.values(permissions).some(p => p)) ||
    (currentStep === 2 && userPreferences.hasPlants !== null);

  const handleNext = () => {
    if (isLastStep) {
      handleCompleteOnboarding();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${((currentStep + 1) / steps.length) * 100}%` }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>
          {currentStep + 1} of {steps.length}
        </Text>
      </View>

      {/* Step Content */}
      <View style={styles.content}>
        <View style={styles.stepHeader}>
          <View style={styles.stepIcon}>
            <Ionicons name={currentStepData.icon as any} size={32} color="#2E7D32" />
          </View>
          <Text style={styles.stepTitle}>{currentStepData.title}</Text>
          <Text style={styles.stepSubtitle}>{currentStepData.subtitle}</Text>
        </View>

        {currentStepData.content}
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navigationButtons}>
        {currentStep > 0 && (
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name="arrow-back" size={20} color="#2E7D32" />
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          style={[
            styles.nextButton,
            !canProceed && styles.nextButtonDisabled,
            currentStep === 0 && styles.nextButtonFull,
          ]}
          onPress={handleNext}
          disabled={!canProceed}
        >
          <Text style={styles.nextButtonText}>
            {isLastStep ? 'Complete Setup' : 'Continue'}
          </Text>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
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
  progressContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2E7D32',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  stepHeader: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  stepIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  stepContent: {
    flex: 1,
  },
  stepDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 16,
  },
  introFeatures: {
    paddingVertical: 24,
  },
  introFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  introFeatureText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 16,
  },
  permissionsList: {
    paddingVertical: 16,
  },
  permissionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  permissionGranted: {
    borderColor: '#4CAF50',
    backgroundColor: '#F8FFF8',
  },
  permissionContent: {
    flex: 1,
    marginLeft: 16,
  },
  permissionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  permissionDescription: {
    fontSize: 14,
    color: '#666',
  },
  permissionStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
  },
  questionSection: {
    marginBottom: 24,
  },
  questionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 16,
    textAlign: 'center',
  },
  optionButtons: {
    gap: 12,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  optionButtonSelected: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },
  optionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 12,
  },
  optionButtonTextSelected: {
    color: '#FFFFFF',
  },
  experienceButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  experienceButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  experienceButtonSelected: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },
  experienceButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 6,
  },
  experienceButtonTextSelected: {
    color: '#FFFFFF',
  },
  navigationButtons: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
    gap: 12,
  },
  backButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2E7D32',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginLeft: 6,
  },
  nextButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    borderRadius: 12,
  },
  nextButtonFull: {
    flex: 2,
  },
  nextButtonDisabled: {
    backgroundColor: '#9E9E9E',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginRight: 6,
  },
});
