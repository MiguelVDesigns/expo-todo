import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { CheckBox, Input, Button } from '@rneui/themed';

          // Styles for the app
          const styles = StyleSheet.create({
            container: {
              flex: 1,
              backgroundColor: '#f5f6fa',
              paddingTop: 60,
              paddingBottom: 60,
              paddingHorizontal: 20,
              alignItems: 'center',
            },
            contentWrapper: {
              width: '100%',
              maxWidth: 650,
            },
            title: {
              fontSize: 28,
              fontWeight: 'bold',
              marginBottom: 20,
              textAlign: 'center',
              color: '#000000',
            },
            inputArea: {
              backgroundColor: '#ffffff',
              padding: 15,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#eee',
              marginBottom: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
            },
          });


// Main App component
export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Buy groceries', completed: false },
    { key: '2', description: 'Walk the dog', completed: false },
    { key: '3', description: 'Read a book', completed: false },
  ]);
  // State for the input text
  const [inputText, setInputText] = useState('');

  // Function to add a new task
  const addTask = () => {
    if (inputText.trim().length > 0) {
      const newTask = {
        key: Date.now().toString(),
        description: inputText,
        completed: false,
      };
      setTasks([...tasks, newTask]);
      setInputText('');
    }
  };

  // Function to toggle the completion status of a task
  const toggleTask = (key) => {
    setTasks(
      tasks.map((item) =>
        item.key === key ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Function to render each task item
  const renderItem = ({ item }) => (
    <CheckBox
      title={item.description}
      checked={item.completed}
      onPress={() => toggleTask(item.key)} 
          containerStyle={{
            backgroundColor: '#ffffff',
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '#eee',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            marginBottom: 10,
          }}
          textStyle={
            item.completed 
            ? { 
              textDecorationLine: 'line-through', textDecorationStyle: 'solid', color: '#a5a5a5' } 
            : null
          }
    />
  );

  // Main render function
  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <Text style={styles.title}>To-Do List</Text>
      <View style={styles.inputArea}>
        <Input
          placeholder="What needs to be done?"
          value={inputText}
          onChangeText={setInputText}
          inputContainerStyle={{ borderBottomWidth: 0 }}

            inputStyle={{
              paddingLeft: 10,
              fontSize: 16,
              color: '#2d3436',
            }}
        />
        <Button title="Add" onPress={addTask} />
      </View>

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        style={{ width: '100%' }}
      />
    </View>
  </View>
  );
} 
