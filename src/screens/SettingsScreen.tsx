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
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const handleSubscription = () => {
    Alert.alert('Pro Subscription', 'Upgrade to Pro for unlimited plants and advanced features!\n\n• Unlimited plants\n• Unlimited triage assessments\n• Advanced care schedules\n• Multi-room light mapping\n• Pest alert history\n• Data export');
  };

  const handleNotifications = () => {
    Alert.alert('Notifications', 'Set up care reminders and alerts.');
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out? This will reset your onboarding and you\'ll need to set up Folia again.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: performLogout,
        },
      ]
    );
  };

  const performLogout = async () => {
    try {
      // Clear onboarding status to return to welcome screen
      await AsyncStorage.removeItem('onboardingComplete');
      
      // In a real app, you would also clear:
      // - User authentication tokens
      // - Plant data (if user chooses)
      // - User preferences
      // - Cache data
      
      Alert.alert(
        'Logged Out',
        'You have been logged out successfully. The app will restart to the welcome screen.',
        [
          {
            text: 'OK',
            onPress: () => {
              // In a real app, you might use a navigation reset or app restart
              // For now, we'll just show a message
              Alert.alert('Restart Required', 'Please restart the app to see the welcome screen.');
            },
          },
        ]
      );
    } catch (error) {
      console.error('Error during logout:', error);
      Alert.alert('Error', 'There was an error logging out. Please try again.');
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This will permanently delete your account and all plant data. This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete Account',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Account Deletion', 'Account deletion feature coming soon. Please contact support for assistance.');
          },
        },
      ]
    );
  };

  const SettingItem = ({ icon, title, subtitle, onPress }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress: () => void;
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingIcon}>
        <Ionicons name={icon as any} size={24} color="#2E7D32" />
      </View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        {/* App Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Settings</Text>
          <SettingItem
            icon="notifications"
            title="Notifications"
            subtitle="Care reminders and alerts"
            onPress={handleNotifications}
          />
          <SettingItem
            icon="location"
            title="Location"
            subtitle="Set your location for local alerts"
            onPress={() => Alert.alert('Location', 'Location settings coming soon!')}
          />
        </View>

        {/* Subscription */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subscription</Text>
          <TouchableOpacity style={styles.proCard} onPress={handleSubscription}>
            <View style={styles.proIcon}>
              <Ionicons name="star" size={32} color="#FFD700" />
            </View>
            <View style={styles.proContent}>
              <Text style={styles.proTitle}>Upgrade to Pro</Text>
              <Text style={styles.proSubtitle}>
                Unlimited plants, advanced features, and more!
              </Text>
              <Text style={styles.proPrice}>$19-29/year</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
          </TouchableOpacity>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <SettingItem
            icon="help-circle"
            title="Help & Support"
            subtitle="FAQs and contact support"
            onPress={() => Alert.alert('Help', 'Help & support coming soon!')}
          />
          <SettingItem
            icon="information-circle"
            title="About"
            subtitle="App version and information"
            onPress={() => Alert.alert('About Folia', 'Folia v1.0\nYour AI-powered plant care assistant')}
          />
        </View>

        {/* Account Management */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Management</Text>
          <SettingItem
            icon="log-out"
            title="Log Out"
            subtitle="Sign out and return to welcome screen"
            onPress={handleLogout}
          />
          <TouchableOpacity style={styles.deleteAccountItem} onPress={handleDeleteAccount}>
            <View style={styles.settingIcon}>
              <Ionicons name="trash" size={24} color="#F44336" />
            </View>
            <View style={styles.settingContent}>
              <Text style={[styles.settingTitle, { color: '#F44336' }]}>Delete Account</Text>
              <Text style={styles.settingSubtitle}>Permanently delete your account and data</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9E9E9E" />
          </TouchableOpacity>
        </View>

        {/* Current Plan Status */}
        <View style={styles.planStatus}>
          <Text style={styles.planTitle}>Current Plan: Free</Text>
          <Text style={styles.planDetails}>
            • Up to 5 plants{'\n'}
            • 1 triage per month{'\n'}
            • Basic reminders{'\n'}
            • AR Light Map{'\n'}
            • Toxicity badges
          </Text>
        </View>

        {/* App Version */}
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>Folia v1.0.0</Text>
          <Text style={styles.versionSubtext}>Made with 🌱 for plant parents</Text>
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
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  section: {
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#F5F5F5',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingIcon: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingContent: {
    flex: 1,
    marginLeft: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  proCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFF8E1',
    borderWidth: 1,
    borderColor: '#FFD54F',
    marginHorizontal: 20,
    borderRadius: 12,
    marginVertical: 8,
  },
  proIcon: {
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  proContent: {
    flex: 1,
    marginLeft: 12,
  },
  proTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E65100',
  },
  proSubtitle: {
    fontSize: 14,
    color: '#EF6C00',
    marginTop: 2,
  },
  proPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E65100',
    marginTop: 4,
  },
  planStatus: {
    margin: 20,
    padding: 16,
    backgroundColor: '#E8F5E8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  planTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  planDetails: {
    fontSize: 14,
    color: '#388E3C',
    lineHeight: 20,
  },
  deleteAccountItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: '#FFF5F5',
  },
  versionInfo: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 20,
  },
  versionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  versionSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
