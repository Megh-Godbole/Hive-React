import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  SafeAreaView,
  Switch,
} from 'react-native';
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  deleteDoc,
  doc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db } from '../../firebase/config.js';
import styles from './TaskScreen.styles';

const TaskScreen = () => {
  const user = auth.currentUser;
  const [groupId, setGroupId] = useState('');
  const [groups, setGroups] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [taskName, setTaskName] = useState('');
  const [taskMembers, setTaskMembers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);

  // Fetch groups where the user is a member
  useEffect(() => {
    if (!user) {
      return;
    }

    const q = query(collection(db, 'groups'), where('members', 'array-contains', user.email));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const groupList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setGroups(groupList);
    });

    return () => unsubscribe();
  }, [user]);

  // Fetch tasks for selected group
  useEffect(() => {
    if (!groupId) return;

    const q = query(collection(db, 'tasks'), where('groupId', '==', groupId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedTasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(loadedTasks);
    });

    return () => unsubscribe();
  }, [groupId]);

  const toggleStatus = async (taskId, currentStatus) => {
    try {
      await updateDoc(doc(db, 'tasks', taskId), {
        status: currentStatus === 'done' ? 'pending' : 'done',
      });
    } catch (error) {
      console.error('Error toggling task status:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await deleteDoc(doc(db, 'tasks', id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const createTask = async () => {
    if (!taskName || !groupId || selectedMembers.length === 0) {
      alert('Please enter a task name and select at least one member');
      return;
    }
  
    try {
      await addDoc(collection(db, 'tasks'), {
        name: taskName,
        groupId,
        members: selectedMembers,
        status: 'pending',
        timestamp: Date.now(),
      });
      setTaskName('');
      setSelectedMembers([]);
      setModalVisible(false);
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tasks</Text>

      <FlatList
        data={groups}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setGroupId(item.id);
              setTaskMembers(item.members);
            }}
            style={[styles.groupButton, groupId === item.id && styles.selectedGroup]}
          >
            <Text style={groupId === item.id ? styles.groupButtonTextSelected : styles.groupButtonText}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.groupListContainer}
      />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <View style={styles.taskHeader}>
              <Text style={styles.taskName}>{item.name}</Text>
              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <Text style={styles.delete}>🗑️</Text>
              </TouchableOpacity>
            </View>
            <Text>Members: {item.members.join(', ')}</Text>
            <View style={styles.statusRow}>
              <Text>Status: </Text>
              <Switch
                value={item.status === 'done'}
                onValueChange={() => toggleStatus(item.id, item.status)}
              />
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={groupId ? <Text>No tasks in this group</Text> : null}
      />

      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add Task</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TextInput
              placeholder="Task Name"
              value={taskName}
              onChangeText={setTaskName}
              style={styles.input}
            />
            <Text style={styles.modalLabel}>Assign to:</Text>
            {taskMembers.map((email) => (
              <TouchableOpacity
                key={email}
                onPress={() => {
                  setSelectedMembers((prev) =>
                    prev.includes(email)
                      ? prev.filter((e) => e !== email)
                      : [...prev, email]
                  );
                }}
              >
                <Text style={styles.userSelect}>
                  {selectedMembers.includes(email) ? '✓' : '○'} {email}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={createTask} style={styles.modalButton}>
              <Text style={styles.modalButtonText}>Create</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={[styles.modalButton, { backgroundColor: '#ccc' }]}
            >
              <Text style={styles.modalButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default TaskScreen;
