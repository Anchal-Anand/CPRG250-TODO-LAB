import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import ToDoForm from "../components/ToDoForm";
import ToDoList from "../components/ToDoList";

export default function Index() {
  // explicitly define the type of tasks
  const [tasks, setTasks] = useState<string[]>([]);

  // addTask function
  const addTask = (taskText: string) => {
    if (!taskText || taskText.trim() === "") return;  // avoid empty tasks
    setTasks([...tasks, taskText]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My ToDo List</Text>

      {/* pass addTask down */}
      <ToDoForm addTask={addTask} />

      {/* show list */}
      <ToDoList tasks={tasks} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
