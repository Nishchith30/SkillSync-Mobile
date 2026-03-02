import React, { useState } from "react";
import { View, TextInput, Button, Alert, StyleSheet } from "react-native";

export default function CreatePostScreen() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = () => {
    if (!title || !body) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    Alert.alert("Post Created", `Title: ${title}`);
    
    setTitle("");
    setBody("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Description"
        value={body}
        onChangeText={setBody}
        style={styles.input}
        multiline
      />

      <Button title="Create Post" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
});