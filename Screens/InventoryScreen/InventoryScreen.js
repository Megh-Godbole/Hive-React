import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  SafeAreaView,
} from 'react-native';
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { auth, db } from '../../firebase/config.js';
import styles from './InventoryScreen.styles';

const InventoryScreen = () => {
  const user = auth.currentUser;
  const [groupId, setGroupId] = useState('');
  const [groups, setGroups] = useState([]);
  const [inventoryItems, setInventoryItems] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [itemName, setItemName] = useState('');
  const [itemQuantity, setItemQuantity] = useState('');
  const [itemCost, setItemCost] = useState('');
  const [itemCategory, setItemCategory] = useState('');
  const [groupMembers, setGroupMembers] = useState([]);

  const inventoryCategories = ['Grocery', 'Furniture', 'Appliances', 'Cleaning', 'Kitchen'];

  // Fetch groups where the user is a member
  useEffect(() => {
    if (!user) {
      return;
    }

    const q = query(collection(db, 'groups'), where('members', 'array-contains', user.email));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const groupList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setGroups(groupList);
    });

    return () => unsubscribe();
  }, [user]);

  // Fetch inventory items for selected group
  useEffect(() => {
    if (!groupId) return;

    const q = query(collection(db, 'inventory'), where('groupId', '==', groupId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedItems = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setInventoryItems(loadedItems);
    });

    return () => unsubscribe();
  }, [groupId]);

  const deleteInventoryItem = async (id) => {
    try {
      await deleteDoc(doc(db, 'inventory', id));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const createInventoryItem = async () => {
    if (!itemName || !itemCategory || !itemQuantity || !itemCost || !groupId) {
      alert('Please fill in all fields');
      return;
    }

    try {
      await addDoc(collection(db, 'inventory'), {
        name: itemName,
        groupId,
        category: itemCategory,
        quantity: parseInt(itemQuantity, 10),
        cost: parseFloat(itemCost),
        timestamp: Date.now(),
      });
      setItemName('');
      setItemQuantity('');
      setItemCost('');
      setItemCategory('');
      setModalVisible(false);
    } catch (error) {
      console.error('Error creating inventory item:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Inventory</Text>

      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              setGroupId(item.id);
              setGroupMembers(item.members);
            }}
            style={[styles.groupButton, groupId === item.id && styles.selectedGroup]}
          >
            <Text
              style={groupId === item.id ? styles.groupButtonTextSelected : styles.groupButtonText}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.groupListContainer}
      />

      <FlatList
        data={inventoryItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <View style={styles.itemHeader}>
              <Text style={styles.itemName}>{item.name}</Text>
              <TouchableOpacity onPress={() => deleteInventoryItem(item.id)}>
                <Text style={styles.delete}>🗑️</Text>
              </TouchableOpacity>
            </View>
            <Text>Category: {item.category}</Text>
            <Text>Quantity: {item.quantity}</Text>
            <Text>Cost: ${item.cost}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={groupId ? <Text>No items in this group</Text> : null}
      />

      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add Item</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TextInput
              placeholder="Item Name"
              value={itemName}
              onChangeText={setItemName}
              style={styles.input}
            />
            <TextInput
              placeholder="Quantity"
              value={itemQuantity}
              onChangeText={setItemQuantity}
              style={styles.input}
              keyboardType="numeric"
            />
            <TextInput
              placeholder="Cost"
              value={itemCost}
              onChangeText={setItemCost}
              style={styles.input}
              keyboardType="numeric"
            />
            <Text style={styles.modalLabel}>Select Category:</Text>
            {inventoryCategories.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setItemCategory(cat)}
              >
                <Text style={styles.userSelect}>
                  {itemCategory === cat ? '✓' : '○'} {cat}
                </Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity onPress={createInventoryItem} style={styles.modalButton}>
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

export default InventoryScreen;
