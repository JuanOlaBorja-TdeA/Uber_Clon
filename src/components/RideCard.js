import React from 'react';

import {
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const RideCard = ({
  title,
  price,
  time,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.title}>
        {title}
      </Text>

      <Text>{time}</Text>

      <Text>${price}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',

    marginVertical: 10,

    padding: 15,

    borderRadius: 12,

    elevation: 3,
  },

  title: {
    fontWeight: 'bold',

    fontSize: 18,
  },
});

export default RideCard;
