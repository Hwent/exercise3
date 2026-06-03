import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";

export default function DirectoryCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={[styles.circle, { backgroundColor: item.color }]}>
        <Text style={styles.icon}>{item.icon}</Text>
      </View>

      <Text style={[styles.cardText, { color: item.color }]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: "center",
    marginBottom: 35,
  },

  circle: {
    width: 115,
    height: 115,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  icon: {
    fontSize: 34,
  },

  cardText: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
  },
});