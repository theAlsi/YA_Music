import React from 'react';

import { Button, StyleSheet, Text, View } from 'react-native';

import { useLoadAccount } from '@features/account';

const AuthScreenComponent = () => {
  const { userCode, status, startAuthScreen } = useLoadAccount();

  return (
    <View style={styles.screen}>
      <Button title="Войти в Яндекс.Музыку" onPress={startAuthScreen} />
      {userCode && <Text>Ваш код: {userCode}</Text>}
      <Text>{status}</Text>
    </View>
  );
};

export const AuthScreen = React.memo(AuthScreenComponent);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: 'column',
  },
});
