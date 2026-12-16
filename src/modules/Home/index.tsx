import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../services/Context/AuthContext';
import styles from './style';

const Home = () => {
  const { user } = useAuth();
  const [imageFailed, setImageFailed] = useState(false);
  if (!user) {
    return null;
  }

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning.' : hour < 17 ? 'Good afternoon.' : 'Good evening.';
  const initials = `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`.toUpperCase();

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.name}>{user.firstName || user.username}</Text>
        </View>
        <View style={styles.avatar}>
          {user.image && !imageFailed
            ? <Image source={{ uri: user.image }} style={styles.avatarImage} onError={() => setImageFailed(true)} />
            : <Text style={styles.initials}>{initials}</Text>}
        </View>
      </View>
      <Text style={styles.message}>Your inspections will appear here.</Text>
    </SafeAreaView>
  );
};

export default Home;
