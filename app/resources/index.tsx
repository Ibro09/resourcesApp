import { Image } from 'expo-image';
import { Dimensions, Platform, StyleSheet, Text, View } from 'react-native';
import Pdf from "react-native-pdf";

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { WebView } from "react-native-webview";

 function PDFViewer() {
  return (
    <WebView
      source={{
        uri: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      }}
      style={{ flex: 1 }}
    />
  );
}

export default function HomeScreen() {
 const source = {
    uri: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    cache: true,
  };

  return (
   <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Resources Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pdf: {
    flex: 1,
    width: Dimensions.get("window").width,
  },
});
