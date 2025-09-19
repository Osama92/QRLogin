// import { router, useLocalSearchParams } from 'expo-router';
// import React from 'react';
// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import QRCodeGenerator from '../components/QRCodeGenerator';

// export default function HomeScreen() {
//   const { username } = useLocalSearchParams();

//   // Handle case where username might not be passed properly
//   const displayUsername = username || 'User';

//   const handleProfilePress = () => {
//     router.push({
//       pathname: '/profile',
//       params: { username: displayUsername }
//     });
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.welcomeText}>Welcome, {displayUsername}!</Text>
      
//       <TouchableOpacity onPress={handleProfilePress} style={styles.profileContainer}>
//         <View style={styles.profileImagePlaceholder}>
//           <Text style={styles.profileText}>Profile Picture</Text>
//         </View>
//         <Text style={styles.profileLink}>Tap to edit profile</Text>
//       </TouchableOpacity>

//       <View style={styles.qrSection}>
//         <Text style={styles.qrTitle}>Your QR Code</Text>
//         <Text style={styles.qrSubtitle}>Updates every 5 minutes</Text>
//         {displayUsername && <QRCodeGenerator username={displayUsername as string} />}
//       </View>

//       <TouchableOpacity 
//         style={styles.logoutButton}
//         onPress={() => router.replace('/')}
//       >
//         <Text style={styles.logoutText}>Logout</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#f5f5f5',
//   },
//   welcomeText: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginVertical: 20,
//     color: '#333',
//   },
//   profileContainer: {
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   profileImagePlaceholder: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     backgroundColor: '#ddd',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   profileText: {
//     color: '#666',
//     fontSize: 12,
//     textAlign: 'center',
//   },
//   profileLink: {
//     color: '#007AFF',
//     fontSize: 14,
//   },
//   qrSection: {
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   qrTitle: {
//     fontSize: 20,
//     fontWeight: '600',
//     marginBottom: 5,
//     color: '#333',
//   },
//   qrSubtitle: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 15,
//   },
//   logoutButton: {
//     backgroundColor: '#FF3B30',
//     padding: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   logoutText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });

// import { router, useLocalSearchParams } from 'expo-router';
// import React from 'react';
// import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import QRCodeGenerator from '../components/QRCodeGenerator';

// export default function HomeScreen() {
//   const { username } = useLocalSearchParams();

//   // Handle case where username might not be passed properly
//   const displayUsername = (Array.isArray(username) ? username[0] : username) || 'User';

//   const handleProfilePress = () => {
//     router.push({
//       pathname: '/profile',
//       params: { username: displayUsername }
//     });
//   };

//   return (
//     <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
//       <View style={styles.container}>
//         <Text style={styles.welcomeText}>My Digital ID</Text>
        
//         {/* ID Card Container */}
//         <View style={styles.idCard}>
//           {/* Card Header */}
//           <View style={styles.cardHeader}>
//             <Text style={styles.companyName}>SECURE ACCESS</Text>
//             <Text style={styles.cardType}>DIGITAL ID CARD</Text>
//           </View>

//           {/* Profile Section */}
//           <TouchableOpacity onPress={handleProfilePress} style={styles.profileSection}>
//             <View style={styles.profileImageContainer}>
//               <View style={styles.profileImagePlaceholder}>
//                 <Text style={styles.profileText}>Photo</Text>
//               </View>
//             </View>
//             <View style={styles.userInfo}>
//               <Text style={styles.userName}>{displayUsername}</Text>
//               <Text style={styles.userRole}>Member</Text>
//               <Text style={styles.userId}>ID: {displayUsername.toUpperCase().substring(0, 8)}</Text>
//             </View>
//           </TouchableOpacity>

//           {/* QR Code Section - 60% of UI */}
//           <View style={styles.qrSection}>
//             <Text style={styles.qrTitle}>ACCESS QR CODE</Text>
//             <Text style={styles.qrSubtitle}>Valid for 5 minutes</Text>
//             {displayUsername && (
//               <View style={styles.qrContainer}>
//                 <QRCodeGenerator username={displayUsername as string} />
//               </View>
//             )}
//             <Text style={styles.qrNote}>Scan this code for verification</Text>
//           </View>

//           {/* Card Footer */}
//           <View style={styles.cardFooter}>
//             <Text style={styles.footerText}>Issued: {new Date().toLocaleDateString()}</Text>
//             <Text style={styles.footerText}>Status: ACTIVE</Text>
//           </View>
//         </View>

//         {/* Action Buttons */}
//         <View style={styles.actionButtons}>
//           <TouchableOpacity 
//             style={styles.profileButton}
//             onPress={handleProfilePress}
//           >
//             <Text style={styles.profileButtonText}>Edit Profile</Text>
//           </TouchableOpacity>
          
//           <TouchableOpacity 
//             style={styles.logoutButton}
//             onPress={() => router.replace('/')}
//           >
//             <Text style={styles.logoutButtonText}>Logout</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: {
//     flex: 1,
//     backgroundColor: '#e8f4f8',
//   },
//   scrollContent: {
//     flexGrow: 1,
//     padding: 16,
//   },
//   container: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   welcomeText: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginVertical: 20,
//     color: '#2c3e50',
//     textAlign: 'center',
//   },
//   idCard: {
//     width: '100%',
//     maxWidth: 400,
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 0,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.1,
//     shadowRadius: 15,
//     elevation: 5,
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//     overflow: 'hidden',
//   },
//   cardHeader: {
//     backgroundColor: '#2c3e50',
//     padding: 15,
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     alignItems: 'center',
//   },
//   companyName: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//     letterSpacing: 1,
//   },
//   cardType: {
//     color: '#ecf0f1',
//     fontSize: 12,
//     marginTop: 4,
//     opacity: 0.9,
//   },
//   profileSection: {
//     flexDirection: 'row',
//     padding: 20,
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#ecf0f1',
//   },
//   profileImageContainer: {
//     marginRight: 15,
//   },
//   profileImagePlaceholder: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     backgroundColor: '#3498db',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 3,
//     borderColor: '#bdc3c7',
//   },
//   profileText: {
//     color: 'white',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   userInfo: {
//     flex: 1,
//   },
//   userName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#2c3e50',
//     marginBottom: 4,
//   },
//   userRole: {
//     fontSize: 14,
//     color: '#7f8c8d',
//     marginBottom: 4,
//   },
//   userId: {
//     fontSize: 12,
//     color: '#95a5a6',
//     fontWeight: '500',
//   },
//   qrSection: {
//     padding: 25,
//     alignItems: 'center',
//     backgroundColor: '#f8f9fa',
//     minHeight: 300, // 60% of typical screen height
//   },
//   qrTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#2c3e50',
//     marginBottom: 5,
//     letterSpacing: 0.5,
//   },
//   qrSubtitle: {
//     fontSize: 12,
//     color: '#7f8c8d',
//     marginBottom: 20,
//   },
//   qrContainer: {
//     width: '100%',
//     alignItems: 'center',
//     justifyContent: 'center',
//     minHeight: 200,
//   },
//   qrNote: {
//     fontSize: 11,
//     color: '#95a5a6',
//     marginTop: 15,
//     textAlign: 'center',
//     fontStyle: 'italic',
//   },
//   cardFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//     backgroundColor: '#ecf0f1',
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   footerText: {
//     fontSize: 10,
//     color: '#7f8c8d',
//     fontWeight: '500',
//   },
//   actionButtons: {
//     width: '100%',
//     maxWidth: 400,
//     marginTop: 25,
//     gap: 12,
//   },
//   profileButton: {
//     backgroundColor: '#3498db',
//     padding: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   profileButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   logoutButton: {
//     backgroundColor: '#e74c3c',
//     padding: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   logoutButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });

// import { router, useLocalSearchParams } from 'expo-router';
// import React, { useEffect, useState } from 'react';
// import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import QRCodeGenerator from '../components/QRCodeGenerator';
// import { getCurrentUser } from '../utils/auth';

// export default function HomeScreen() {
//   const { username } = useLocalSearchParams();
//   const [profilePicture, setProfilePicture] = useState(getCurrentUser().profilePicture);

//   // Handle case where username might not be passed properly
//   const displayUsername = username || getCurrentUser().username || 'User';

//   // Update profile picture when it changes
//   useEffect(() => {
//     const user = getCurrentUser();
//     setProfilePicture(user.profilePicture);
//   }, []);

//   const handleProfilePress = () => {
//     router.push({
//       pathname: '/profile',
//       params: { username: displayUsername }
//     });
//   };

//   return (
//     <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
//       <View style={styles.container}>
//         <Text style={styles.welcomeText}>My Digital ID</Text>
        
//         {/* ID Card Container */}
//         <View style={styles.idCard}>
//           {/* Card Header */}
//           <View style={styles.cardHeader}>
//             <Text style={styles.companyName}>SECURE ACCESS</Text>
//             <Text style={styles.cardType}>DIGITAL ID CARD</Text>
//           </View>

//           {/* Profile Section */}
//           <TouchableOpacity onPress={handleProfilePress} style={styles.profileSection}>
//             <View style={styles.profileImageContainer}>
//               {profilePicture ? (
//                 <Image source={{ uri: profilePicture }} style={styles.profileImage} />
//               ) : (
//                 <View style={styles.profileImagePlaceholder}>
//                   <Text style={styles.profileText}>Photo</Text>
//                 </View>
//               )}
//             </View>
//             <View style={styles.userInfo}>
//               <Text style={styles.userName}>{displayUsername}</Text>
//               <Text style={styles.userRole}>Member</Text>
//               <Text style={styles.userId}>ID: {displayUsername}</Text>
//             </View>
//           </TouchableOpacity>

//           {/* QR Code Section - 60% of UI */}
//           <View style={styles.qrSection}>
//             <Text style={styles.qrTitle}>ACCESS QR CODE</Text>
//             {/* <Text style={styles.qrSubtitle}>Valid for 5 minutes</Text> */}
//             {displayUsername && (
//               <View style={styles.qrContainer}>
//                 <QRCodeGenerator username={displayUsername as string} />
//               </View>
//             )}
//             <Text style={styles.qrNote}>Scan this code for attendance verification</Text>
//           </View>

//           {/* Action Buttons */}
//           <View style={styles.actionButtons}>

//             <TouchableOpacity 
//               style={styles.logoutButton}
//               onPress={() => router.replace('/')}
//             >
//               <Text style={styles.logoutButtonText}>Logout</Text>
//             </TouchableOpacity>
//           </View>

//           {/* Card Footer */}
//           <View style={styles.cardFooter}>
//             <Text style={styles.footerText}>Issued: {new Date().toLocaleDateString()}</Text>
//             <Text style={styles.footerText}>Status: ACTIVE</Text>
//           </View>
//         </View>
//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   scrollContainer: {
//     flex: 1,
//     backgroundColor: '#e8f4f8',
//   },
//   scrollContent: {
//     flexGrow: 1,
//     padding: 16,
//     justifyContent: 'center',
//   },
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   welcomeText: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginVertical: 20,
//     color: '#2c3e50',
//     textAlign: 'center',
//   },
//   idCard: {
//     width: '100%',
//     maxWidth: 400,
//     backgroundColor: 'white',
//     borderRadius: 20,
//     padding: 0,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.1,
//     shadowRadius: 15,
//     elevation: 5,
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//     overflow: 'hidden',
//   },
//   cardHeader: {
//     backgroundColor: '#2c3e50',
//     padding: 15,
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     alignItems: 'center',
//   },
//   companyName: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//     letterSpacing: 1,
//   },
//   cardType: {
//     color: '#ecf0f1',
//     fontSize: 12,
//     marginTop: 4,
//     opacity: 0.9,
//   },
//   profileSection: {
//     flexDirection: 'row',
//     padding: 20,
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#ecf0f1',
//   },
//   profileImageContainer: {
//     marginRight: 15,
//   },
//   profileImage: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     borderWidth: 3,
//     borderColor: '#bdc3c7',
//   },
//   profileImagePlaceholder: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     backgroundColor: '#3498db',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 3,
//     borderColor: '#bdc3c7',
//   },
//   profileText: {
//     color: 'white',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   userInfo: {
//     flex: 1,
//   },
//   userName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#2c3e50',
//     marginBottom: 4,
//   },
//   userRole: {
//     fontSize: 14,
//     color: '#7f8c8d',
//     marginBottom: 4,
//   },
//   userId: {
//     fontSize: 12,
//     color: '#95a5a6',
//     fontWeight: '500',
//   },
//   qrSection: {
//     padding: 25,
//     alignItems: 'center',
//     backgroundColor: '#f8f9fa',
//     minHeight: 300,
//   },
//   qrTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#2c3e50',
//     marginBottom: 5,
//     letterSpacing: 0.5,
//   },
//   qrSubtitle: {
//     fontSize: 12,
//     color: '#7f8c8d',
//     marginBottom: 20,
//   },
//   qrContainer: {
//     width: '100%',
//     alignItems: 'center',
//     justifyContent: 'center',
//     minHeight: 200,
//   },
//   qrNote: {
//     fontSize: 11,
//     color: '#95a5a6',
//     marginTop: 15,
//     textAlign: 'center',
//     fontStyle: 'italic',
//   },
//   actionButtons: {
//     padding: 15,
//     gap: 10,
//   },
//   scanButton: {
//     backgroundColor: '#4CAF50',
//     padding: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   scanButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   adminButton: {
//     backgroundColor: '#FF9800',
//     padding: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   adminButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   logoutButton: {
//     backgroundColor: '#e74c3c',
//     padding: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   logoutButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   cardFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 15,
//     backgroundColor: '#ecf0f1',
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   footerText: {
//     fontSize: 10,
//     color: '#7f8c8d',
//     fontWeight: '500',
//   },
// });

// File: HomeScreen.tsx

import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
// Alert is now included in the import list to fix the error
import { Alert, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import QRCodeGenerator from '../components/QRCodeGenerator'; // Make sure this component exists
import { getLoggedInUser, isAdminUser, logout, User } from '../utils/auth';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [user, setUser] = useState<User | null>(null);

  // This effect runs every time the screen comes into focus, ensuring the user is always authenticated.
  useFocusEffect(
    useCallback(() => {
      const currentUser = getLoggedInUser();
      
      if (currentUser) {
        setUser(currentUser);
      } else {
        // If the user is not logged in (e.g., app was restarted), redirect them.
        Alert.alert("Session Expired", "Please log in again to continue.");
        router.replace('/');
      }
    }, [])
  );

  const handleLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Logout", 
          style: "destructive", 
          onPress: () => {
            logout(); // Clear the session state in auth.ts
            router.replace('/'); // Navigate back to the login screen
          }
        }
      ]
    );
  };

  // While the user state is being set, render a loading state or blank screen to prevent flicker.
  if (!user) {
    return <View style={styles.scrollContainer} />; // Or a <ActivityIndicator />
  }

  return (
    <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>My Digital ID</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutIcon}>
          <Ionicons name="log-out-outline" size={28} color="#e74c3c" />
        </TouchableOpacity>
      </View>
      
      {/* ID Card Container */}
      <View style={styles.idCard}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            {(user as any).profilePicture ? (
              <Image source={{ uri: (user as any).profilePicture }} style={styles.profileImage} />
            ) : (
              <View style={styles.profileImagePlaceholder}>
                <Ionicons name="person" size={40} color="white" />
              </View>
            )}
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName} numberOfLines={1} ellipsizeMode="tail">{user.name}</Text>
            <Text style={styles.userRole}>{user.role === 'admin' ? 'Administrator' : 'Member'}</Text>
            <Text style={styles.userId} numberOfLines={1} ellipsizeMode="tail">ID: {user.email}</Text>
          </View>
        </View>

        {/* QR Code Section */}
        <View style={styles.qrSection}>
          <Text style={styles.qrTitle}>ACCESS QR CODE</Text>
          <View style={styles.qrContainer}>
            <QRCodeGenerator username={user.email} />
          </View>
          <Text style={styles.qrNote}>Scan this code for access and verification</Text>
        </View>

        {/* Card Footer */}
        <View style={styles.cardFooter}>
          <Text style={styles.footerText}>Status: ACTIVE</Text>
        </View>
      </View>

      {/* Conditionally render the Admin Dashboard button if the user is an admin */}
      {isAdminUser() && (
        <TouchableOpacity 
          style={styles.adminButton}
          onPress={() => router.push('/admin')}
        >
          <Ionicons name="shield-checkmark-outline" size={22} color="white" />
          <Text style={styles.adminButtonText}>Admin Dashboard</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#f4f5f7',
  },
  scrollContent: {
    flexGrow: 1,
    padding: width * 0.05,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  logoutIcon: {
    padding: 8,
  },
  idCard: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
  },
  profileSection: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#1f2937',
  },
  profileImageContainer: {
    marginRight: 15,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: '#4b5563',
  },
  profileImagePlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#4b5563',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  userRole: {
    fontSize: 14,
    color: '#d1d5db',
    marginTop: 2,
  },
  userId: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  qrSection: {
    padding: 25,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  qrTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  qrContainer: {
    marginVertical: 15,
  },
  qrNote: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  cardFooter: {
    padding: 15,
    backgroundColor: '#f9fafb',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  adminButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#10b981',
    marginTop: 25,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  adminButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});