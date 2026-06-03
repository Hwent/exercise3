import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

export default function BackButton({ onPress }) {
  return (
    <TouchableOpacity style={styles.backButton} onPress={onPress}>
      <Text style={styles.backText}> Back</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  backButton: {
    marginBottom: 15,
  },

  backText: {
    fontSize: 18,
    color: "#333",
    fontWeight: "600",
  },
});