import { initializeApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyBLF1q0zFElTvvrTVI7RSIPCcvgd8wrjM4",
  authDomain: "hive-pwa-final-project.firebaseapp.com",
  projectId: "hive-pwa-final-project",
  storageBucket: "hive-pwa-final-project.firebasestorage.app",
  messagingSenderId: "1056183165672",
  appId: "1:1056183165672:web:4498b34378767bbf305f5d"
};

const app = initializeApp(firebaseConfig);

// Use this instead of getAuth(app)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

const db = getFirestore(app);

export { auth, db };
