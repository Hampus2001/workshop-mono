import { Image, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import Counter from "shared";

export default function Native() {
  const [articles, setArticles] = useState<any>({});
  useEffect(() => {
    fetchArticles();
  }, []);

  async function fetchArticles() {
    const res = await fetch("http://localhost:1337/api/articles");
    const data = await res.json();

    console.log(data.data[0].content);
    setArticles(data.data[0]);
  }

  return (
    <View style={styles.container}>
      {articles.title && (
        <View style={styles.container}>
          <Text>{articles?.title}</Text>
          <Image
            style={styles.image}
            source={{ uri: articles?.content[0].image.url }}
          />
          <View style={styles.function}>
            <Text>function from packages/shared:</Text>
            <Text>
              Counter: <Counter />
            </Text>
          </View>
        </View>
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    fontWeight: "bold",
    marginBottom: 20,
    fontSize: 36,
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  function: {
    display: "flex",
    padding: 16,
    backgroundColor: "#7986CB",
    borderRadius: 16,
  },
});
