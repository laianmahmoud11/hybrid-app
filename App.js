import { StyleSheet, View  } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView} from 'react-native-webview';

export default function App() {
  return (
    <SafeAreaView style={styles.safeareaview}>
    <View style={styles.safeareaview}>
      <WebView 
        source={{ uri: 'https://www.google.com' }}
        style={styles.webview}
        startInLoadingState={true}
      />
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeareaview: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});
