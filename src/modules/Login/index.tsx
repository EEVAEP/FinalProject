import React, { useState } from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { InvalidCredentialsError, LoginRequestError, loginUser } from '../../services/Api';
import { useAuth } from '../../services/Context/AuthContext';
import { theme } from '../../theme';
import styles from './style';

const Login = () => {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    const missingUsername = !username.trim();
    const missingPassword = !password;
    setUsernameError(missingUsername);
    setPasswordError(missingPassword);
    setMessage('');
    if (missingUsername || missingPassword || isSubmitting) {
      return;
    }

    Keyboard.dismiss();
    setIsSubmitting(true);
    try {
      const response = await loginUser(username.trim(), password);
      const { id, firstName, lastName, username: name, email, image, accessToken } = response;
      await signIn(accessToken, { id, firstName, lastName, username: name, email, image });
    } catch (error) {
      if (error instanceof InvalidCredentialsError) {
        setMessage('Username or password is wrong. Check them and try again.');
      } else if (error instanceof LoginRequestError) {
        setMessage("Can't reach the server. Check your internet connection.");
      } else {
        console.log('Could not save login');
        setMessage("Couldn't save your login. Try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior="height">
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.top}>
            <View style={styles.logo}>
              <Ionicons name="checkbox-outline" size={26} color={theme.colors.card} />
            </View>
            <Text style={styles.title}>SiteCheck</Text>
            <Text style={styles.subtitle}>Log in to start your inspections</Text>
          </View>

          <View style={styles.form}>
            {!!message && <View style={styles.alert}><Text style={styles.alertText}>{message}</Text></View>}
            <View style={styles.field}>
              <Text style={styles.label}>Username</Text>
              <TextInput
                style={[styles.input, usernameError && styles.inputError]}
                value={username}
                onChangeText={value => { setUsername(value); setUsernameError(false); setMessage(''); }}
                placeholder="Your username"
                placeholderTextColor={theme.colors.mutedText}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="username"
                editable={!isSubmitting}
                returnKeyType="next"
              />
              {usernameError && <Text style={styles.fieldError}>Enter your username</Text>}
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordRow}>
                <TextInput
                  style={[styles.input, styles.passwordInput, passwordError && styles.inputError]}
                  value={password}
                  onChangeText={value => { setPassword(value); setPasswordError(false); setMessage(''); }}
                  placeholder="Your password"
                  placeholderTextColor={theme.colors.mutedText}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="current-password"
                  editable={!isSubmitting}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
                <Pressable style={styles.eye} onPress={() => setShowPassword(value => !value)} disabled={isSubmitting} accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}>
                  <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.colors.mutedText} />
                </Pressable>
              </View>
              {passwordError && <Text style={styles.fieldError}>Enter your password</Text>}
            </View>
            <Pressable style={[styles.button, isSubmitting && styles.buttonDisabled]} onPress={handleLogin} disabled={isSubmitting}>
              {isSubmitting ? <ActivityIndicator color={theme.colors.card} /> : <Text style={styles.buttonText}>Log in</Text>}
            </Pressable>
          </View>
          <Text style={styles.hint}>Practice users: dummyjson.com/users, for example emilys / emilyspass.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
