import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';

const LoginScreen = ({
  navigation,
}) => {
  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        UberClone
      </Text>

      <Text style={styles.title}>
        Welcome Back
      </Text>

      <CustomInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <CustomInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <CustomButton
        title="Login"
      />

      <Text
        style={styles.register}
        onPress={() =>
          navigation.navigate(
            'Register',
          )
        }
      >
        Create Account
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: 'center',

    padding: 20,

    backgroundColor: '#FFF',
  },

  logo: {
    fontSize: 40,

    fontWeight: 'bold',

    textAlign: 'center',

    marginBottom: 30,
  },

  title: {
    fontSize: 28,

    fontWeight: 'bold',

    marginBottom: 30,
  },

  register: {
    marginTop: 20,

    textAlign: 'center',
  },
});

export default LoginScreen;
