import React, { useEffect, useState } from 'react';
import {View, Text, FlatList, TouchableOpacity,Modal, TextInput, Alert, SafeAreaView} from 'react-native';
import {collection, addDoc, onSnapshot,query, where, deleteDoc, doc, getDocs, getDoc} from 'firebase/firestore';
import { auth, db } from '../../firebase/config.js'
import { Ionicons } from '@expo/vector-icons';
import styles from './GroupScreen.style';

const GroupScreen = () => {
  const [user, setUser] = useState(null);
  const [groups, setGroups] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberList, setMemberList] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  // Fetch full user data from Firestore
  useEffect(() => {
    const fetchCurrentUser = async () => {
      const authUser = auth.currentUser;
      if (!authUser) return;

      const userDoc = await getDoc(doc(db, 'users', authUser.uid));
      if (userDoc.exists()) {
        setUser({ uid: authUser.uid, ...userDoc.data() });
      }
    };

    fetchCurrentUser();
  }, []);

  // Fetch groups once user is loaded
  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'groups'), where('members', 'array-contains', user.email));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userGroups = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setGroups(userGroups);
    });

    return () => unsubscribe();
  }, [user]);

  // Load all users except current user
  useEffect(() => {
    const fetchUsers = async () => {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const users = querySnapshot.docs.map(doc => doc.data().email).filter(email => email !== user?.email);
      setAllUsers(users);
    };

    if (user) fetchUsers();
  }, [user]);

  const addMember = () => {
    if (!memberEmail.trim() || memberList.includes(memberEmail)) {
      Alert.alert('Invalid or duplicate member');
      return;
    }
    setMemberList([...memberList, memberEmail.trim()]);
    setMemberEmail('');
  };

  const createGroup = async () => {
    if (!newGroupName.trim()) {
      Alert.alert('Group name cannot be empty.');
      return;
    }

    try {
      await addDoc(collection(db, 'groups'), {
        name: newGroupName,
        members: [user.email, ...memberList],
      });
      setNewGroupName('');
      setMemberEmail('');
      setMemberList([]);
      setModalVisible(false);
    } catch (error) {
      Alert.alert('Error creating group', error.message);
    }
  };

  const deleteGroup = async (groupId) => {
    await deleteDoc(doc(db, 'groups', groupId));
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: 'center', marginTop: 20 }}>Loading user...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.screenTitle}>Your Groups</Text>

      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.groupItem}>
            <View style={{ flex: 1 }}>
              <Text style={styles.groupName}>{item.name}</Text>
              <Text style={styles.memberText}>Members: {item.members.join(', ')}</Text>
            </View>
            <TouchableOpacity onPress={() => deleteGroup(item.id)}>
              <Ionicons name="trash" size={22} color="red" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No groups found.</Text>}
      />

      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>+ Add Group</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TextInput
              placeholder="Group Name"
              value={newGroupName}
              onChangeText={setNewGroupName}
              style={styles.input}
            />

            <Text style={styles.modalLabel}>Add Member</Text>
            <TextInput
              placeholder="Enter email"
              value={memberEmail}
              onChangeText={setMemberEmail}
              style={styles.input}
            />
            <TouchableOpacity onPress={addMember} style={[styles.modalButton, { backgroundColor: '#4CAF50' }]}>
              <Text style={styles.modalButtonText}>+ Add Member</Text>
            </TouchableOpacity>

            {allUsers.length > 0 && (
              <FlatList
                data={allUsers}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity onPress={() => setMemberEmail(item)}>
                    <Text style={styles.userSelect}>• {item}</Text>
                  </TouchableOpacity>
                )}
                style={{ marginTop: 10 }}
              />
            )}

            <Text style={{ marginTop: 10 }}>Selected Members:</Text>
            <FlatList
              data={memberList}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => <Text style={{ marginLeft: 10 }}>• {item}</Text>}
            />

            <TouchableOpacity onPress={createGroup} style={styles.modalButton}>
              <Text style={styles.modalButtonText}>Create</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={[styles.modalButton, { backgroundColor: '#ccc' }]}>
              <Text style={styles.modalButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default GroupScreen;
