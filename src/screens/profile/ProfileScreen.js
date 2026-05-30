import React from 'react';

import {
  View,
  Button,
} from 'react-native';

import useAuth from '../../hooks/useAuth';

const ProfileScreen = () => {
  const { logout } = useAuth();

  return (
    <View>
      <Button
        title="Logout"
        onPress={logout}
      />
    </View>
  );
};

export default ProfileScreen;
