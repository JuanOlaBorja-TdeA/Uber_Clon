import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../styles/theme';

const CustomInput = props => {
  return (
    <View style={styles.container}>
      <TextInput
        {...props}
        style={styles.input}
        placeholderTextColor="#999"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },

  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});

export default CustomInput;
