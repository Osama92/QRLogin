// File: (admin)/upload-users.tsx

import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { EncodingType, readAsStringAsync } from 'expo-file-system/legacy';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as XLSX from 'xlsx';
import { addUserBatch, User } from '../utils/auth'; // Adjust path if needed

export default function UploadUsersScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('Select an XLSX file to begin.');

  const pickAndProcessFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // Only allow .xlsx files
      });

      if (result.canceled) {
        return;
      }
      
      setIsLoading(true);
      setStatus('Reading file...');

      const fileUri = result.assets[0].uri;
      const fileContent = await readAsStringAsync(fileUri, { encoding: EncodingType.Base64 });
      
      setStatus('Parsing user data...');
      const wb = XLSX.read(fileContent, { type: 'base64' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      
      // Convert sheet to an array of arrays, skipping the header row
      const data = XLSX.utils.sheet_to_json(ws, { header: 1, range: 1 }) as string[][];

      if (data.length === 0) {
        throw new Error("The selected file is empty or has no data in the required format.");
      }

      const newUsers: Omit<User, 'id'>[] = data
        .filter(row => row[0] && row[1] && row[1].includes('@')) // Ensure name and a valid-looking email exist
        .map(row => ({
          name: row[0],
          email: row[1],
          password: '123456', // Default password
          role: 'user',
        }));

      setStatus(`Found ${newUsers.length} users. Uploading to database...`);
      
      const { success, skipped } = await addUserBatch(newUsers);

      Alert.alert(
        'Upload Complete',
        `${success} new users were added.\n${skipped} users were skipped (duplicates).`,
        [{ text: 'OK', onPress: () => router.back() }]
      );
      
    } catch (error: any) {
      console.error("Upload process failed:", error);
      Alert.alert('Error', error.message || 'An unexpected error occurred during the upload.');
    } finally {
      setIsLoading(false);
      setStatus('Select an XLSX file to begin.');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="arrow-back-outline" size={28} color="#333" />
      </TouchableOpacity>
      
      <View style={styles.content}>
        <Ionicons name="cloud-upload-outline" size={80} color="#3b82f6" />
        <Text style={styles.title}>Upload User List</Text>
        <Text style={styles.subtitle}>
          Select an XLSX file with Names in Column A and Emails in Column B. Data should start from row 2.
        </Text>

        <TouchableOpacity style={styles.uploadButton} onPress={pickAndProcessFile} disabled={isLoading}>
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Ionicons name="document-attach-outline" size={22} color="white" />
              <Text style={styles.buttonText}>Select File</Text>
            </>
          )}
        </TouchableOpacity>
        
        {isLoading && <Text style={styles.statusText}>{status}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f5f7', paddingTop: 60 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  backButton: { position: 'absolute', top: 60, left: 20, zIndex: 1 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#111827', marginTop: 20, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#6b7280', textAlign: 'center', marginTop: 12, marginBottom: 40 },
  uploadButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: '#3b82f6', paddingVertical: 16, paddingHorizontal: 30, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
  statusText: { marginTop: 20, fontSize: 14, color: '#374151' },
});