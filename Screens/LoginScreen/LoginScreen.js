import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { auth, db } from '../../firebase/config.js'
import { doc, setDoc } from 'firebase/firestore';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import styles from './LoginScreen.styles';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (email && password) {
            signInWithEmailAndPassword(auth, email, password)
                .then(() => navigation.replace('Home'))
                .catch(err => Alert.alert('Login failed', err.message));
        } else {
            Alert.alert('Error', 'Please enter email and password');
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
          if (user) {
            const userRef = doc(db, 'users', user.uid);
            await setDoc(userRef, {
              email: user.email
            }, { merge: true });
          }
        });
    
        return () => unsubscribe();
      }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Hive Login</Text>

            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <Text style={styles.linkText} onPress={() => navigation.navigate('Signup')}>
                Don't have an account? Sign up here.
            </Text>
        </View>
    );
};

export default LoginScreen;
