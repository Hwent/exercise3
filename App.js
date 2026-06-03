import React, { useState } from "react";
import { Text, FlatList, StyleSheet, SafeAreaView, View } from "react-native";

import { directories } from "./data/directories";
import DirectoryCard from "./components/DirectoryCard";
import MessageItem from "./components/MessageItem";
import BackButton from "./components/BackButton";

export default function App() {
  const [selectedDirectory, setSelectedDirectory] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      {selectedDirectory === null ? (
        <>
          <Text style={styles.title}>Message Directory</Text>

          <FlatList
            data={directories}
            numColumns={2}
            keyExtractor={(item) => item.name}
            contentContainerStyle={styles.grid}
            renderItem={({ item }) => (
              <DirectoryCard
                item={item}
                onPress={() => setSelectedDirectory(item)}
              />
            )}
          />
        </>
      ) : (
        <>
          <BackButton onPress={() => setSelectedDirectory(null)} />

          <View style={styles.detailHeader}>
            <View
              style={[
                styles.detailCircle,
                { backgroundColor: selectedDirectory.color },
              ]}
            >
              <Text style={styles.detailIcon}>{selectedDirectory.icon}</Text>
            </View>

            <Text
              style={[
                styles.detailTitle,
                { color: selectedDirectory.color },
              ]}
            >
              {selectedDirectory.name}
            </Text>
          </View>

          <FlatList
            data={selectedDirectory.messages}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => <MessageItem message={item} />}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingTop: 35,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#333",
  },

  grid: {
    paddingBottom: 30,
  },

  detailHeader: {
    alignItems: "center",
    marginBottom: 25,
  },

  detailCircle: {
    width: 130,
    height: 130,
    borderRadius: 65,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  detailIcon: {
    fontSize: 42,
  },

  detailTitle: {
    fontSize: 30,
    fontWeight: "bold",
  },
});