import { IconSymbol } from "@/components/ui/icon-symbol";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Cpt121Screen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);

  const navigateToPdfViewer = (uri: string, title: string) => {
    router.push({
      pathname: "/PdfViewer",
      params: {
        pdfUri: uri,
        title: title,
      },
    });
  };

  const tabs = ["PDF", "Q/A"];

  const pdfResources = [
    {
      id: 1,
      title: "Introduction to CPT 121",
      type: "PDF",
      uri: "https://drive.google.com/file/d/1NTSHBmxzQ0nuC7LAg3MHuo0ULs5xqsAg/view?usp=drive_link",
    },
    {
      id: 2,
      title: "Advanced Concepts",
      type: "PDF",
      uri: "https://drive.google.com/file/d/1NTSHBmxzQ0nuC7LAg3MHuo0ULs5xqsAg/view?usp=drive_link",
    },
    {
      id: 3,
      title: "Chapter 1 Notes",
      type: "Notes",
      uri: "https://drive.google.com/file/d/1NTSHBmxzQ0nuC7LAg3MHuo0ULs5xqsAg/view?usp=drive_link",
    },
    {
      id: 4,
      title: "Study Guide",
      type: "Notes",
      uri: "https://drive.google.com/file/d/1NTSHBmxzQ0nuC7LAg3MHuo0ULs5xqsAg/view?usp=drive_link",
    },
  ];

  const qaResources = [
    {
      id: 1,
      title: "Common Questions",
      type: "Q/A",
      uri: "https://drive.google.com/file/d/1Gqr2UxCusnDXEPbmHnaQ_6PHFbaQgm_g/view?usp=drive_link",
    },
    {
      id: 2,
      title: "Practice Problems",
      type: "Q/A",
      uri: "https://drive.google.com/file/d/1Gqr2UxCusnDXEPbmHnaQ_6PHFbaQgm_g/view?usp=drive_link",
    },
  ];

  const getContent = () => {
    switch (activeTab) {
      case 0:
        return pdfResources;
      case 1:
        return qaResources;

      default:
        return [];
    }
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={styles.header}>
        <Text style={styles.title}>CPT 121</Text>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.tab, activeTab === index && styles.activeTab]}
            onPress={() => setActiveTab(index)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === index && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <View style={styles.contentContainer}>
        {getContent().map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.resourceCard}
            onPress={() => navigateToPdfViewer(item.uri, item.title)}
          >
            <View style={styles.cardContent}>
              <IconSymbol
                name={
                  item.type === "PDF"
                    ? "doc.fill"
                    : item.type === "Q/A"
                      ? "bubble.right"
                      : "note.text"
                }
                size={24}
                color="#8800ff"
              />
              <Text style={styles.resourceTitle}>{item.title}</Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color="#ccc" />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#8800ff",
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    backgroundColor: "#fafafa",
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: "center",
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#8800ff",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#999",
  },
  activeTabText: {
    color: "#8800ff",
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  resourceCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 25,
    paddingHorizontal: 12,
    marginVertical: 8,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#8800ff",
    borderWidth: 1,
    borderColor: "#8800ff58",
  },
  cardContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
});
