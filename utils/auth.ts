

// export interface User {
//   username: string;
//   password: string;
//   profilePicture?: string;
//   role: 'user' | 'admin';
// }

// // Renamed for clarity and consistency
// export interface Scan {
//   id: string;
//   username: string;
//   timestamp: Date;
//   qrData: string;
//   isValid: boolean;
// }

// // --- NEW HELPER FUNCTION ---
// // Checks if two Date objects are on the same calendar day.
// const isSameDay = (first: Date, second: Date): boolean => {
//   return (
//     first.getFullYear() === second.getFullYear() &&
//     first.getMonth() === second.getMonth() &&
//     first.getDate() === second.getDate()
//   );
// };

// // --- (No changes to user state management) ---
// let currentUser: User = {
//   username: 'demo',
//   password: 'password123',
//   profilePicture: undefined,
//   role: 'user'
// };

// let adminUser: User = {
//   username: 'admin',
//   password: 'admin123',
//   profilePicture: undefined,
//   role: 'admin'
// };

// // Use the new Scan interface
// let scanHistory: Scan[] = [];

// let loggedInUser: User | null = null;

// export const getCurrentUser = (): User => {
//   return loggedInUser || currentUser;
// };

// // ... (Other user functions are unchanged)
// export const setLoggedInUser = (user: User): void => { loggedInUser = user; };
// export const updateUser = (updates: Partial<User>): void => {
//   if (loggedInUser) { loggedInUser = { ...loggedInUser, ...updates }; }
//   currentUser = { ...currentUser, ...updates };
// };
// //export const validateLogin = (username: string, password: string, isAdmin: boolean = false): User | null => { /* ... */ return null; };
// export const isAdminUser = (): boolean => { return loggedInUser?.role === 'admin'; };
// export const logout = (): void => { loggedInUser = null; };
// // --- END of user functions ---


// // --- Scan History Functions ---
// export const addScanHistory = (scan: Omit<Scan, 'id'>): void => {
//   const newScan: Scan = {
//     ...scan,
//     id: Math.random().toString(36).substr(2, 9),
//   };
//   scanHistory.unshift(newScan);
// };

// export const getScanHistory = (): Scan[] => {
//   return scanHistory;
// };

// export const clearScanHistory = (): void => {
//   scanHistory = [];
// };

// export const validateLogin = (username: string, password: string, isAdmin: boolean = false): User | null => {
//   if (isAdmin) {
//     if (username === adminUser.username && password === adminUser.password) {
//       return adminUser;
//     }
//   } else {
//     if (username === currentUser.username && password === currentUser.password) {
//       return currentUser;
//     }
//   }
//   return null;
// };

// export const validateQRCode = (qrData: string, username: string): boolean => {
//   if (!qrData.includes(username)) return false;
//   const parts = qrData.split('-');
//   if (parts.length < 2) return false;
//   const timestamp = parseInt(parts[1]);
//   const currentTime = Math.floor(Date.now() / (5 * 60 * 1000));
//   return currentTime - timestamp <= 1;
// };

// // --- NEW EXPORTED FUNCTION ---
// /**
//  * Checks the in-memory scan history to see if a specific QR code
//  * has already been successfully scanned today.
//  * @param qrData The data from the QR code to check.
//  * @returns `true` if the code has been scanned today, otherwise `false`.
//  */
// export const hasBeenScannedToday = (qrData: string): boolean => {
//   const today = new Date();
//   // .some is efficient because it stops as soon as it finds a match
//   return scanHistory.some(
//     (scan) => scan.qrData === qrData && isSameDay(scan.timestamp, today)
//   );
// };

// File: utils/auth.ts

import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, doc, getDocs, query, where, writeBatch } from 'firebase/firestore';
import { db } from '../utils/firebase'; // Import your initialized Firestore instance

// --- INTERFACES ---

export interface User {
  id?: string; // Firestore document ID
  name: string;
  email: string;
  password: string; // WARNING: Storing plaintext passwords is not secure for production.
  role: 'user' | 'admin';
}

export interface Scan {
  id: string;
  username: string;
  timestamp: Date;
  qrData: string;
  isValid: boolean;
}

// --- CONSTANTS ---
const HISTORY_STORAGE_KEY = '@ScanHistory:key';

// --- SESSION MANAGEMENT ---

// This variable holds the currently logged-in user for the duration of the app session.
let loggedInUser: User | null = null;

export const setLoggedInUser = (user: User | null): void => {
  loggedInUser = user;
};

export const getLoggedInUser = (): User | null => {
  return loggedInUser;
};

export const isAdminUser = (): boolean => {
  return loggedInUser?.role === 'admin';
};

export const logout = (): void => {
  loggedInUser = null;
};

// --- AUTHENTICATION LOGIC ---

/**
 * Validates user credentials. Checks for the hardcoded admin first,
 * then queries the Firestore database for other users.
 * This is now an async function.
 * @param emailOrUsername - The email or username being used to log in.
 * @param password - The password.
 * @returns A User object if successful, otherwise null.
 */
export const validateLogin = async (emailOrUsername: string, password: string): Promise<User | null> => {
  // 1. Check for the hardcoded admin credentials first.
  if (emailOrUsername.toLowerCase() === 'admin@system.com' && password === 'Qwerty') {
    const adminUser: User = {
      name: 'Debola (Admin)',
      email: 'admin@system.com', // A placeholder email
      role: 'admin',
      password: '***', // Never return the real password
    };
    setLoggedInUser(adminUser);
    return adminUser;
  }

  // 2. If not the admin, query Firestore for a regular user.
  try {
    const usersRef = collection(db, 'users');
    const q = query(
      usersRef,
      where('email', '==', emailOrUsername.toLowerCase()),
      where('password', '==', password)
    );

    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      console.log('No matching user found in Firestore.');
      return null;
    }

    const userDoc = querySnapshot.docs[0];
    const user = { id: userDoc.id, ...userDoc.data() } as User;
    
    setLoggedInUser(user);
    return user;
  } catch (error) {
    console.error("Error validating login from Firestore:", error);
    return null;
  }
};

/**
 * Uploads a batch of new users to Firestore, checking for and skipping duplicate emails.
 * @param newUsers - An array of user objects to be added.
 * @returns An object with the count of successful and skipped uploads.
 */
export const addUserBatch = async (newUsers: Omit<User, 'id'>[]): Promise<{success: number, skipped: number}> => {
  if (!newUsers || newUsers.length === 0) {
    return { success: 0, skipped: 0 };
  }

  const usersRef = collection(db, 'users');
  const batch = writeBatch(db);
  let successCount = 0;
  let skippedCount = 0;

  // For performance, fetch all existing emails once to check for duplicates in memory.
  const existingDocs = await getDocs(usersRef);
  const existingEmails = new Set(existingDocs.docs.map(doc => doc.data().email));

  newUsers.forEach(user => {
    if (user.email && !existingEmails.has(user.email)) {
      // If the email is new, add it to the batch and our temporary set.
      const newUserDocRef = doc(usersRef);
      batch.set(newUserDocRef, user);
      existingEmails.add(user.email); // Prevents adding duplicates from the same file.
      successCount++;
    } else {
      // If email already exists or is missing, skip it.
      skippedCount++;
    }
  });

  await batch.commit();
  return { success: successCount, skipped: skippedCount };
};



let scanHistory: Scan[] = [];

const isSameDay = (first: Date, second: Date): boolean =>
  first.getFullYear() === second.getFullYear() &&
  first.getMonth() === second.getMonth() &&
  first.getDate() === second.getDate();

// export const addScanHistory = (scan: Omit<Scan, 'id'>): void => {
//   const newScan: Scan = { ...scan, id: Math.random().toString(36).substring(2, 9) };
//   scanHistory.unshift(newScan);
// };
export const addScanHistory = async (scan: Omit<Scan, 'id'>): Promise<void> => {
  try {
    const currentHistory = await getScanHistory();
    const newScan: Scan = {
      ...scan,
      id: `${scan.timestamp.getTime()}-${Math.random().toString(36).substring(2, 9)}`,
    };
    const updatedHistory = [newScan, ...currentHistory];
    const jsonValue = JSON.stringify(updatedHistory);
    await AsyncStorage.setItem(HISTORY_STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error("Error saving scan history to AsyncStorage:", error);
  }
};

export const clearScanHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing scan history from AsyncStorage:", error);
  }
};

// export const getScanHistory = (): Scan[] => {
//   return scanHistory;
// };
export const getScanHistory = async (): Promise<Scan[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
    if (jsonValue === null) {
      return []; // No history found, return empty array
    }
    const history = JSON.parse(jsonValue);
    // IMPORTANT: Convert timestamp strings from storage back into Date objects
    return history.map((scan: any) => ({
      ...scan,
      timestamp: new Date(scan.timestamp),
    }));
  } catch (error) {
    console.error("Error fetching scan history from AsyncStorage:", error);
    return []; // Return empty array on failure
  }
};

export const hasBeenScannedToday = async (qrData: string): Promise<boolean> => {
    const history = await getScanHistory();
    const today = new Date();
    return history.some(scan => scan.qrData === qrData && isSameDay(scan.timestamp, today));
};

export const validateQRCode = (qrData: string, username: string): boolean => {
  if (!qrData.includes(username)) return false;
  const parts = qrData.split('-');
  if (parts.length < 2) return false;
  const timestamp = parseInt(parts[1], 10);
  const currentTime = Math.floor(Date.now() / (5 * 60 * 1000));
  return currentTime - timestamp <= 1; // Valid for 5 minutes
};