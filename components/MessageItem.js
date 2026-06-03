import React from "react";
import { Text, View, StyleSheet } from "react-native";

export default function MessageItem({ message }) {
  return (
    <View style={styles.messageBox}>
      <Text style={styles.messageText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  messageBox: {
    backgroundColor: "#f7f7f7",
    padding: 18,
    marginBottom: 14,
    borderRadius: 14,
    borderLeftWidth: 6,
    borderLeftColor: "#00bcd4",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 3,
  },

  messageText: {
    fontSize: 18,
    color: "#333",
    lineHeight: 25,
  },
});