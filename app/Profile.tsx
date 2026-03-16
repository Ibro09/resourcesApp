import { router } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Fut Minna Student",
    email: "student@email.com",
    university: "FUT Minna",
    department: "Computer Science",
    level: "100",
  });

  const handleChange = (key: string, value: string) => {
    setProfile({ ...profile, [key]: value });
  };

  const handleSave = () => {
    setIsEditing(false);
    console.log("Saved Profile:", profile);
  };

  return (
    <View style={styles.container}>
      {/* Sticky Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Your Profile</Text>

        {["name", "email", "university", "department", "level"].map((field) => (
          <View key={field} style={[styles.fieldContainer, isEditing && styles.editingCard]}>
            <Text style={styles.label}>
              {field.replace(/\b\w/g, (c) => c.toUpperCase())}
            </Text>

            {isEditing ? (
              <TextInput
                style={styles.input}
                value={profile[field]}
                onChangeText={(text) => handleChange(field, text)}
              />
            ) : (
              <Text style={styles.value}>{profile[field]}</Text>
            )}
          </View>
        ))}

        <View style={styles.buttonWrapper}>
          {isEditing ? (
            <TouchableOpacity onPress={handleSave} style={[styles.button, styles.saveButton]}>
              <Text style={[styles.buttonText, styles.saveButtonText]}>Save</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => setIsEditing(true)}
              style={[styles.button, styles.editButton]}
            >
              <Text style={[styles.buttonText, styles.editButtonText]}>Edit</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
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
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    zIndex: 10,
  },
  backButton: {
    marginRight: 20,
  },
  backText: {
    fontSize: 28,
    color: "#8800ff",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 18,
    padding: 18,
  
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#8800ff",
    borderWidth: 1,
    borderColor: "#8800ff58",
  },
  editingCard: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#8800ff",
    borderWidth: 1,
    borderColor: "#8800ff58",
  },
  label: {
    fontWeight: "600",
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },
  value: {
    fontSize: 16,
    color: "#222",
  },
  input: {
    borderWidth: 1,
    borderColor: "#8800ff58",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    color: "#222",
  },
  buttonWrapper: {
    marginTop: 30,
    alignItems: "center",
  },
  button: {
    width: "60%",
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#8800ff",
  },
  saveButton: {
    backgroundColor: "#8800ff",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  editButtonText: {
    color: "#8800ff",
  },
  saveButtonText: {
    color: "#fff",
  },
});