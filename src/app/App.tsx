import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { YandexMusicClient } from 'yandex-music-clientt';
import { HomePage } from '@pages/home';

export function App() {
  return (
    <SafeAreaProvider>
      <HomePage />
    </SafeAreaProvider>
  );
}

// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

// const client = new YandexMusicClient({
//   BASE: 'https://api.music.yandex.net:443',
//   HEADERS: {
//     Authorization: `***REMOVED***`,
//     'Accept-Language': 'ru',
//   },
// });

//   client.account.getAccountSettings().then(result => {
//     console.log(result);
//   });

//   client.user.getPlayListsKinds(2344709575, true).then(({ result }) => {
//     console.log(result);
//   });

//   client.user
//     .getUserPlaylistsByIds(2344709575, '3', true, true)
//     .then(({ result }) => {
//       console.log(result);
//     });

//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });
