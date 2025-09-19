// import { router } from 'expo-router';
// import React, { useState } from 'react';
// import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { setLoggedInUser, validateLogin } from '../utils/auth';

// export default function AdminLoginScreen() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const handleAdminLogin = () => {
//     const user = validateLogin(username, password, true);
//     if (user) {
//       setLoggedInUser(user);
//       router.replace('/admin');
//     } else {
//       Alert.alert('Error', 'Invalid admin credentials');
//     }
//   };

//   const goToUserLogin = () => {
//     router.replace('/');
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <Text style={styles.title}>Admin Login</Text>
//         <Text style={styles.subtitle}>Access administrative functions</Text>
//       </View>

//       <View style={styles.form}>
//         <TextInput
//           style={styles.input}
//           placeholder="Admin Username"
//           value={username}
//           onChangeText={setUsername}
//           autoCapitalize="none"
//           placeholderTextColor="#999"
//         />
        
//         <TextInput
//           style={styles.input}
//           placeholder="Admin Password"
//           value={password}
//           onChangeText={setPassword}
//           secureTextEntry
//           placeholderTextColor="#999"
//         />
        
//         <TouchableOpacity style={styles.loginButton} onPress={handleAdminLogin}>
//           <Text style={styles.loginButtonText}>Login as Admin</Text>
//         </TouchableOpacity>

//         <Text style={styles.demoText}>
//           Demo admin credentials: admin / admin123
//         </Text>
//       </View>

//       <View style={styles.footer}>
//         <TouchableOpacity onPress={goToUserLogin}>
//           <Text style={styles.footerText}>← Back to User Login</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1a1a1a',
//     padding: 20,
//   },
//   header: {
//     alignItems: 'center',
//     marginTop: 80,
//     marginBottom: 40,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: 'white',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: '#ccc',
//     textAlign: 'center',
//   },
//   form: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   input: {
//     height: 55,
//     borderWidth: 1,
//     borderColor: '#333',
//     borderRadius: 12,
//     paddingHorizontal: 20,
//     marginBottom: 20,
//     backgroundColor: '#2a2a2a',
//     color: 'white',
//     fontSize: 16,
//   },
//   loginButton: {
//     height: 55,
//     backgroundColor: '#007AFF',
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   loginButtonText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: '600',
//   },
//   demoText: {
//     textAlign: 'center',
//     color: '#666',
//     fontSize: 14,
//     marginTop: 10,
//   },
//   footer: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   footerText: {
//     color: '#007AFF',
//     fontSize: 16,
//     fontWeight: '500',
//   },
// });

// File: (app)/admin-login.tsx or your equivalent path

// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import React, { useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Dimensions,
//   Keyboard,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   TouchableWithoutFeedback,
//   View
// } from 'react-native';
// import { validateLogin } from '../utils/auth'; // The validateLogin function is now async

// const { width, fontScale } = Dimensions.get('window');

// const responsiveFontSize = (size: any) => {
//   const scale = width / 375;
//   return Math.round((size * scale) / fontScale);
// };

// export default function AdminLoginScreen() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [isLoading, setIsLoading] = useState(false);

//   // The login handler must be async to await the result from auth.ts
//   const handleAdminLogin = async () => {
//     if (!username || !password) {
//       Alert.alert('Missing Information', 'Please enter both username and password.');
//       return;
//     }
    
//     Keyboard.dismiss();
//     setIsLoading(true);

//     try {
//       const user = await validateLogin(username, password);
      
//       // Check if the login was successful AND the user has the 'admin' role
//       if (user && user.role === 'admin') {
//         // No need to call setLoggedInUser here, validateLogin already handles it.
//         router.replace('/admin'); // Use replace to clear the login screen from navigation history
//       } else {
//         Alert.alert('Login Failed', 'Invalid admin credentials. Please try again.');
//       }
//     } catch (error) {
//       console.error("Admin login error:", error);
//       Alert.alert('An Error Occurred', 'Could not complete the login process.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//       <View style={styles.container}>
//         <View style={styles.header}>
//           <Text style={styles.title}>Admin Sign In</Text>
//           <Text style={styles.subtitle}>Enter your administrative credentials below</Text>
//         </View>

//         <View style={styles.form}>
//           <View style={styles.inputContainer}>
//             <Ionicons name="person-outline" style={styles.inputIcon} />
//             <TextInput
//               style={styles.input}
//               placeholder="Admin Username"
//               value={username}
//               onChangeText={setUsername}
//               autoCapitalize="none"
//               placeholderTextColor="#9ca3af"
//               returnKeyType="next"
//             />
//           </View>
          
//           <View style={styles.inputContainer}>
//             <Ionicons name="lock-closed-outline" style={styles.inputIcon} />
//             <TextInput
//               style={styles.input}
//               placeholder="Password"
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry
//               placeholderTextColor="#9ca3af"
//               returnKeyType="go"
//               onSubmitEditing={handleAdminLogin}
//             />
//           </View>
          
//           <TouchableOpacity style={styles.loginButton} onPress={handleAdminLogin} disabled={isLoading}>
//             {isLoading ? (
//               <ActivityIndicator color="white" size="small" />
//             ) : (
//               <Text style={styles.loginButtonText}>Sign In</Text>
//             )}
//           </TouchableOpacity>

//           {/* <Text style={styles.demoText}>
//             Use credentials: <Text style={styles.boldText}>debola</Text> / <Text style={styles.boldText}>123456</Text>
//           </Text> */}
//         </View>

//         <View style={styles.footer}>
//           <TouchableOpacity onPress={() => router.replace('/')}>
//             <Text style={styles.footerText}>← Back to User Login</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </TouchableWithoutFeedback>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f4f5f7',
//     paddingHorizontal: '6%',
//   },
//   header: {
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//     flex: 0.3,
//     paddingBottom: '10%',
//   },
//   title: {
//     fontSize: responsiveFontSize(32),
//     fontWeight: 'bold',
//     color: '#111827',
//   },
//   subtitle: {
//     fontSize: responsiveFontSize(16),
//     color: '#6b7280',
//     marginTop: 8,
//   },
//   form: {
//     flex: 0.5,
//     justifyContent: 'center',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'white',
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: '#e5e7eb',
//     marginBottom: 16,
//     paddingHorizontal: 15,
//   },
//   inputIcon: {
//     fontSize: responsiveFontSize(20),
//     color: '#9ca3af',
//     marginRight: 10,
//   },
//   input: {
//     flex: 1,
//     height: 55,
//     color: '#111827',
//     fontSize: responsiveFontSize(16),
//   },
//   loginButton: {
//     height: 55,
//     backgroundColor: '#3b82f6',
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 10,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   loginButtonText: {
//     color: 'white',
//     fontSize: responsiveFontSize(18),
//     fontWeight: '600',
//   },
//   demoText: {
//     textAlign: 'center',
//     color: '#6b7280',
//     fontSize: responsiveFontSize(14),
//     marginTop: 20,
//   },
//   boldText: {
//     fontWeight: '600',
//     color: '#374151',
//   },
//   footer: {
//     flex: 0.2,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   footerText: {
//     color: '#3b82f6',
//     fontSize: responsiveFontSize(16),
//     fontWeight: '600',
//   },
// });

import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { validateLogin } from '../utils/auth';

const { width, fontScale } = Dimensions.get('window');

// --- NEW ---
// Define a unique key to store the admin username in AsyncStorage
const ADMIN_USERNAME_KEY = '@AdminUsername:key';

const responsiveFontSize = (size: number) => {
  const scale = width / 375;
  return Math.round((size * scale) / fontScale);
};

export default function AdminLoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Ref for the password input to auto-focus
  const passwordInputRef = useRef<TextInput>(null);

  // --- NEW ---
  // This useEffect hook runs once when the component mounts to load the saved username.
  useEffect(() => {
    const loadSavedUsername = async () => {
      try {
        const savedUsername = await AsyncStorage.getItem(ADMIN_USERNAME_KEY);
        if (savedUsername !== null) {
          setUsername(savedUsername);
          // If a username is loaded, auto-focus the password field for a better UX
          passwordInputRef.current?.focus();
        }
      } catch (error) {
        console.error("Failed to load admin username from storage", error);
      }
    };

    loadSavedUsername();
  }, []); // The empty array ensures this effect only runs on mount

  const handleAdminLogin = async () => {
    if (!username || !password) {
      Alert.alert('Missing Information', 'Please enter both username and password.');
      return;
    }
    
    Keyboard.dismiss();
    setIsLoading(true);

    try {
      const user = await validateLogin(username, password);
      
      if (user && user.role === 'admin') {
        // --- NEW ---
        // Save the username to AsyncStorage on successful login
        try {
          await AsyncStorage.setItem(ADMIN_USERNAME_KEY, username);
        } catch (error) {
          console.error("Failed to save admin username to storage", error);
        }
        
        router.replace('/admin');
      } else {
        Alert.alert('Login Failed', 'Invalid admin credentials. Please try again.');
      }
    } catch (error) {
      console.error("Admin login error:", error);
      Alert.alert('An Error Occurred', 'Could not complete the login process.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Admin Sign In</Text>
          <Text style={styles.subtitle}>Enter your administrative credentials below</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Admin Username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              placeholderTextColor="#9ca3af"
              returnKeyType="next"
              onSubmitEditing={() => passwordInputRef.current?.focus()} // Move to password on submit
            />
          </View>
          
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" style={styles.inputIcon} />
            <TextInput
              ref={passwordInputRef} // Assign the ref here
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor="#9ca3af"
              returnKeyType="go"
              onSubmitEditing={handleAdminLogin}
            />
          </View>
          
          <TouchableOpacity style={styles.loginButton} onPress={handleAdminLogin} disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <Text style={styles.loginButtonText}>Sign In</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity onPress={() => router.replace('/')}>
            <Text style={styles.footerText}>← Back to User Login</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={{marginTop:20}}>Developed with ♥ Glyde Systems</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f5f7',
    paddingHorizontal: '6%',
  },
  header: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 0.3,
    paddingBottom: '10%',
  },
  title: {
    fontSize: responsiveFontSize(32),
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: responsiveFontSize(16),
    color: '#6b7280',
    marginTop: 8,
  },
  form: {
    flex: 0.5,
    justifyContent: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 16,
    paddingHorizontal: 15,
  },
  inputIcon: {
    fontSize: responsiveFontSize(20),
    color: '#9ca3af',
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 55,
    color: '#111827',
    fontSize: responsiveFontSize(16),
  },
  loginButton: {
    height: 55,
    backgroundColor: '#3b82f6',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  loginButtonText: {
    color: 'white',
    fontSize: responsiveFontSize(18),
    fontWeight: '600',
  },
  footer: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: '#3b82f6',
    fontSize: responsiveFontSize(16),
    fontWeight: '600',
  },
});