import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { auth } from '../../firebase/config.js'
import { createUserWithEmailAndPassword } from 'firebase/auth';
import styles from './SignupScreen.styles';

const SignupScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignup = () => {
        if (email && password) {
            createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    Alert.alert(
                      'Success',
                      'Account created successfully! Please log in.',
                      [
                        {
                          text: 'OK',
                          onPress: () => navigation.navigate('Login'), // Navigate after success
                        },
                      ]
                    );
                  })
                .catch(err => Alert.alert('Signup failed', err.message));
        } else {
            Alert.alert('Error', 'Please enter email and password');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Create Hive Account</Text>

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

            <TouchableOpacity style={styles.button} onPress={handleSignup}>
                <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <Text style={styles.linkText} onPress={() => navigation.navigate('Login')}>
                Already have an account? Login here.
            </Text>
        </View>
    );
};

export default SignupScreen;
