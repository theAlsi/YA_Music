import { StyleSheet, View } from 'react-native';

export function PlayPanel() {
  return <View style={styles.player} />;
}

const styles = StyleSheet.create({
  player: {
    height: 100,
    backgroundColor: '#282c34',
    borderRadius: 16,
  },
});
