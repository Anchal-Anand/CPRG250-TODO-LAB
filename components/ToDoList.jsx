import { StyleSheet, Text, View } from "react-native";

export default function ToDoList({ tasks }) {
  return (
    <View style={styles.container}>
      {tasks.map((task, index) => (
        <View style={styles.item} key={index}>
          <Text style={styles.text}>{task}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  item: {
    padding: 12,
    backgroundColor: "#f0f0f0",
    borderRadius: 5,
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
  },
});
