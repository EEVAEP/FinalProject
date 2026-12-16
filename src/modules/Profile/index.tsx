import React, { useState } from 'react';
import { ActivityIndicator, Modal, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../../components/Avatar';
import { useAuth } from '../../services/Context/AuthContext';
import { theme } from '../../theme';
import styles from './style';

const Profile = () => {
  const { user, signOut } = useAuth();
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState('');

  if (!user) {
    return null;
  }

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }
    setIsLoggingOut(true);
    try {
      await signOut();
    } catch {
      console.log('Could not log out');
      setConfirmVisible(false);
      setError("Couldn't log out. Try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.userCard}>
        <Avatar user={user} size={theme.sizes.profileAvatar} />
        <View style={styles.userDetails}>
          <Text style={styles.name}>{user.firstName} {user.lastName}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
      </View>

      <Text style={styles.sectionLabel}>APP</Text>
      <View style={styles.appCard}>
        <View style={styles.appRow}>
          <Text style={styles.rowLabel}>Version</Text>
          <Text style={styles.rowValue}>1.0.0</Text>
        </View>
        <View style={[styles.appRow, styles.lastRow]}>
          <Text style={styles.rowLabel}>Log in with</Text>
          <Text style={styles.rowValue}>dummyjson.com</Text>
        </View>
      </View>

      {!!error && <Text style={styles.errorText}>{error}</Text>}
      <Pressable style={styles.logoutButton} onPress={() => { setError(''); setConfirmVisible(true); }}>
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>

      <Modal
        visible={confirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => { if (!isLoggingOut) { setConfirmVisible(false); } }}>
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Log out?</Text>
            <Text style={styles.dialogText}>You'll return to the login screen. Your inspections will stay saved on this phone.</Text>
            <View style={styles.dialogActions}>
              <Pressable style={styles.cancelButton} onPress={() => setConfirmVisible(false)} disabled={isLoggingOut}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.confirmButton} onPress={handleLogout} disabled={isLoggingOut}>
                {isLoggingOut
                  ? <ActivityIndicator color={theme.colors.card} />
                  : <Text style={styles.confirmText}>Log out</Text>}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Profile;
