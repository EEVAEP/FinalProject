import React, { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import type { AuthUser } from '../services/Api/types';
import { theme } from '../theme';

const Avatar = ({ user, size = theme.sizes.avatar }: { user: AuthUser; size?: number }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`.toUpperCase();

  return (
    <View style={[styles.circle, { width: size, height: size }]}>
      {user.image && !imageFailed
        ? <Image source={{ uri: user.image }} style={{ width: size, height: size, borderRadius: theme.radius.pill }} onError={() => setImageFailed(true)} />
        : <Text style={styles.initials}>{initials}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.bluePill,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  initials: { color: theme.colors.primary, fontWeight: '700' },
});

export default Avatar;
