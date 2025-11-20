import { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

export default function ToDoForm({ addTask }) {
  const [taskText, setTaskText] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        value={taskText}
        onChangeText={(text) => setTaskText(text)}
      />

      <Button
        title="Add Task"
        onPress={() => {
          addTask(taskText);
          setTaskText(""); // Clear input after adding
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
});
