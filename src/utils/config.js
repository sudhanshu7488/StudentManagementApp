// Import the functions you need from the SDKs you need
import {initializeApp} from '@react-native-firebase/app';

import {getDatabase} from '@react-native-firebase/database';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyAap3uqT9VPinpzjkR8R6pDxVbpBv9Ky_0',
  authDomain: 'student-828e3.firebaseapp.com',
  databaseURL: 'https://student-828e3-default-rtdb.firebaseio.com',
  projectId: 'student-828e3',
  storageBucket: 'student-828e3.firebasestorage.app',
  messagingSenderId: '387893491156',
  appId: '1:387893491156:web:d858ae0f71be0d3d0a9241',
  measurementId: 'G-M7GD1B3YBW',
};
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
