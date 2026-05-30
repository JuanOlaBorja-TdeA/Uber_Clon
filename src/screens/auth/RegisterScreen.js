import React, { useState } from 'react';

import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
} from 'react-native';

import useAuth from '../../hooks/useAuth';

const RegisterScreen = () => {
  const { register } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] =
    useState('');

  const handleRegister = async () => {
    try {
      await register(email, password);
    } catch (error) {
      Alert.alert(
        'Register Error',
        error.message,
      );
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button
        title="Register"
        onPress={handleRegister}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});

export default RegisterScreen;
