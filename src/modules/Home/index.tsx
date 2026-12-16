import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../../components/Avatar';
import { useAuth } from '../../services/Context/AuthContext';
import styles from './style';

const Home = () => {
  const { user } = useAuth();
  if (!user) {
    return null;
  }

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning.' : hour < 17 ? 'Good afternoon.' : 'Good evening.';

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.name}>{user.firstName || user.username}</Text>
        </View>
        <Avatar user={user} />
      </View>
      <Text style={styles.message}>Your inspections will appear here.</Text>
    </SafeAreaView>
  );
};

export default Home;
