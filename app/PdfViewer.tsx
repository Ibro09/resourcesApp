import { IconSymbol } from "@/components/ui/icon-symbol";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { WebView } from "react-native-webview";

export default function PdfViewer() {
  const router = useRouter();
  const { pdfUri, title } = useLocalSearchParams<{
    pdfUri: string;
    title?: string;
  }>();

  if (!pdfUri) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No PDF URI provided</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Handle both file:// URIs and web URLs
  const pdfUrl = pdfUri.startsWith("http") ? pdfUri : `file://${pdfUri}`;

  return (
    <View style={styles.container}>
      {/* Header with back button and title */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButtonIcon}
          onPress={() => router.back()}
        >
          <IconSymbol name="chevron.left" size={24} color="#8800ff" />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>
          {title || "PDF Viewer"}
        </Text>
      </View>

      {/* PDF Viewer using WebView */}
      <WebView
        source={{
          uri: `${pdfUrl}`,
        }}
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    marginTop: 40,
  },
  backButtonIcon: {
    marginRight: 12,
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  backButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#8800ff",
    borderRadius: 6,
    alignItems: "center",
  },
  backButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 16,
  },
  errorText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 30,
  },
});
