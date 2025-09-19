// import { router, useFocusEffect } from 'expo-router';
// import React, { useState } from 'react';
// import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { clearScanHistory, getScanHistory, isAdminUser } from '../utils/auth';

// export default function AdminScreen() {
//   const [scanHistory, setScanHistory] = useState(getScanHistory());

//   useFocusEffect(
//     React.useCallback(() => {
//       // Check if user is admin when screen comes into focus
//       if (!isAdminUser()) {
//         Alert.alert('Access Denied', 'Admin privileges required');
//         router.replace('/admin-login');
//         return;
//       }
//       setScanHistory([...getScanHistory()]);
//     }, [])
//   );

//   const refreshHistory = () => {
//     setScanHistory([...getScanHistory()]);
//   };

//   const clearHistory = () => {
//     Alert.alert(
//       'Clear History',
//       'Are you sure you want to clear all scan history?',
//       [
//         {
//           text: 'Cancel',
//           style: 'cancel',
//         },
//         {
//           text: 'Clear',
//           style: 'destructive',
//           onPress: () => {
//             clearScanHistory();
//             setScanHistory([]);
//           },
//         },
//       ]
//     );
//   };

//   const handleLogout = () => {
//     router.replace('/admin-login');
//   };

//   const getStatusColor = (isValid: boolean) => {
//     return isValid ? '#4CAF50' : '#F44336';
//   };

//   const getStatusText = (isValid: boolean) => {
//     return isValid ? 'VALID' : 'INVALID';
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.headerTop}>
//           <Text style={styles.title}>Admin Dashboard</Text>
//           <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
//             <Text style={styles.logoutText}>Logout</Text>
//           </TouchableOpacity>
//         </View>
//         <Text style={styles.subtitle}>Scan History & Analytics</Text>
//       </View>

//       {/* Actions */}
//       <View style={styles.actions}>
//         <TouchableOpacity 
//           style={styles.actionButton}
//           onPress={() => router.push('/scanner')}
//         >
//           <Text style={styles.actionButtonText}>Scan QR Code</Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity 
//           style={[styles.actionButton, styles.refreshButton]}
//           onPress={refreshHistory}
//         >
//           <Text style={styles.actionButtonText}>Refresh</Text>
//         </TouchableOpacity>

//         <TouchableOpacity 
//           style={[styles.actionButton, styles.clearButton]}
//           onPress={clearHistory}
//         >
//           <Text style={styles.actionButtonText}>Clear All</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Statistics */}
//       <View style={styles.stats}>
//         <View style={styles.statCard}>
//           <Text style={styles.statNumber}>{scanHistory.length}</Text>
//           <Text style={styles.statLabel}>Total Scans</Text>
//         </View>
//         <View style={styles.statCard}>
//           <Text style={[styles.statNumber, styles.validStat]}>
//             {scanHistory.filter(scan => scan.isValid).length}
//           </Text>
//           <Text style={styles.statLabel}>Valid Scans</Text>
//         </View>
//         <View style={styles.statCard}>
//           <Text style={[styles.statNumber, styles.invalidStat]}>
//             {scanHistory.filter(scan => !scan.isValid).length}
//           </Text>
//           <Text style={styles.statLabel}>Invalid Scans</Text>
//         </View>
//       </View>

//       {/* Scan History List */}
//       <ScrollView style={styles.listContainer}>
//         {scanHistory.length === 0 ? (
//           <View style={styles.emptyState}>
//             <Text style={styles.emptyStateText}>No scan history yet</Text>
//             <Text style={styles.emptyStateSubtext}>
//               Scan some QR codes to see them here
//             </Text>
//           </View>
//         ) : (
//           scanHistory.map((scan) => (
//             <View key={scan.id} style={styles.scanItem}>
//               <View style={styles.scanInfo}>
//                 <Text style={styles.username}>{scan.username}</Text>
//                 <Text style={styles.timestamp}>
//                   {scan.timestamp.toLocaleDateString()} at {scan.timestamp.toLocaleTimeString()}
//                 </Text>
//                 <Text style={styles.qrData} numberOfLines={1}>
//                   {scan.qrData}
//                 </Text>
//               </View>
//               <View style={styles.statusContainer}>
//                 <View 
//                   style={[
//                     styles.statusBadge,
//                     { backgroundColor: getStatusColor(scan.isValid) }
//                   ]}
//                 >
//                   <Text style={styles.statusText}>
//                     {getStatusText(scan.isValid)}
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           ))
//         )}
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f8f9fa',
//   },
//   header: {
//     padding: 24,
//     paddingTop: 60,
//     backgroundColor: '#2c3e50',
//   },
//   headerTop: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   subtitle: {
//     fontSize: 16,
//     color: 'rgba(255,255,255,0.8)',
//   },
//   logoutButton: {
//     padding: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 6,
//   },
//   logoutText: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   actions: {
//     flexDirection: 'row',
//     padding: 16,
//     gap: 12,
//     backgroundColor: 'white',
//   },
//   actionButton: {
//     flex: 1,
//     padding: 12,
//     borderRadius: 8,
//     backgroundColor: '#007AFF',
//     alignItems: 'center',
//   },
//   actionButtonText: {
//     color: 'white',
//     fontWeight: '600',
//     fontSize: 14,
//   },
//   refreshButton: {
//     backgroundColor: '#4CAF50',
//   },
//   clearButton: {
//     backgroundColor: '#FF3B30',
//   },
//   stats: {
//     flexDirection: 'row',
//     padding: 16,
//     gap: 12,
//     backgroundColor: 'white',
//     borderBottomWidth: 1,
//     borderBottomColor: '#e0e0e0',
//   },
//   statCard: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#f8f9fa',
//     borderRadius: 12,
//     alignItems: 'center',
//   },
//   statNumber: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#2c3e50',
//     marginBottom: 4,
//   },
//   validStat: {
//     color: '#4CAF50',
//   },
//   invalidStat: {
//     color: '#F44336',
//   },
//   statLabel: {
//     fontSize: 12,
//     color: '#6c757d',
//     fontWeight: '500',
//   },
//   listContainer: {
//     flex: 1,
//     padding: 16,
//   },
//   emptyState: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 40,
//   },
//   emptyStateText: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#6c757d',
//     marginBottom: 8,
//   },
//   emptyStateSubtext: {
//     fontSize: 14,
//     color: '#adb5bd',
//     textAlign: 'center',
//   },
//   scanItem: {
//     flexDirection: 'row',
//     backgroundColor: 'white',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   scanInfo: {
//     flex: 1,
//   },
//   username: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#2c3e50',
//     marginBottom: 4,
//   },
//   timestamp: {
//     fontSize: 12,
//     color: '#6c757d',
//     marginBottom: 4,
//   },
//   qrData: {
//     fontSize: 10,
//     color: '#adb5bd',
//     fontFamily: 'monospace',
//   },
//   statusContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   statusBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   statusText: {
//     color: 'white',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
// });

// File: AdminScreen.tsx


// import { Ionicons } from '@expo/vector-icons';
// // --- FIX 1: Change the import statement to use the 'legacy' path ---
// import { cacheDirectory, EncodingType, writeAsStringAsync } from 'expo-file-system/legacy';
// import { router, useFocusEffect } from 'expo-router';
// import * as Sharing from 'expo-sharing';
// import React, { useCallback, useState } from 'react';
// import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import * as XLSX from 'xlsx';
// import { getScanHistory, isAdminUser, logout, Scan } from '../utils/auth';

// export default function AdminScreen() {
//   const [scanHistory, setScanHistory] = useState<Scan[]>([]);

//   const refreshHistory = useCallback(() => {
//     const sortedHistory = [...getScanHistory()].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
//     setScanHistory(sortedHistory);
//   }, []);

//   useFocusEffect(
//     useCallback(() => {
//       if (!isAdminUser()) {
//         Alert.alert('Access Denied', 'Admin privileges required');
//         router.replace('/admin-login');
//         return;
//       }
//       refreshHistory();
//     }, [refreshHistory])
//   );

//   const handleLogout = () => {
//     logout();
//     router.replace('/admin-login');
//   };

//   const exportToXLSX = async () => {
//     if (scanHistory.length === 0) {
//       Alert.alert('No Data', 'There is no scan history to export.');
//       return;
//     }

//     try {
//       const dataToExport = scanHistory.map(scan => ({
//         Username: scan.username,
//         Timestamp: scan.timestamp.toLocaleString(),
//         'QR Data': scan.qrData,
//         Status: scan.isValid ? 'Valid' : 'Invalid',
//       }));

//       const ws = XLSX.utils.json_to_sheet(dataToExport);
//       const wb = XLSX.utils.book_new();
//       XLSX.utils.book_append_sheet(wb, ws, 'ScanHistory');
      
//       const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });
//       const filename = `scan_history_${new Date().toISOString().split('T')[0]}.xlsx`;
      
//       // --- FIX 2: Use the directly imported functions without the 'FileSystem.' prefix ---
//       const uri = cacheDirectory + filename;

//       await writeAsStringAsync(uri, wbout, {
//         encoding: EncodingType.Base64, // Now this works perfectly
//       });
//       // --- END OF FIX ---

//       if (!(await Sharing.isAvailableAsync())) {
//         Alert.alert("Sharing isn't available on your platform");
//         return;
//       }

//       await Sharing.shareAsync(uri, {
//         mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//         dialogTitle: 'Export Scan History',
//       });
//     } catch (error:any) {
//       console.error('Export Error:', error);
//       Alert.alert('Export Failed', `An error occurred: ${error.message || 'Please try again.'}`);
//     }
//   };

//   const getStatusColor = (isValid: boolean) => (isValid ? '#28a745' : '#dc3545');

//   const totalScans = scanHistory.length;
//   const validScans = scanHistory.filter(scan => scan.isValid).length;
//   const invalidScans = totalScans - validScans;

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View style={styles.headerTop}>
//           <Text style={styles.title}>Dashboard</Text>
//           <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
//             <Ionicons name="log-out-outline" size={26} color="#e5e7eb" />
//           </TouchableOpacity>
//         </View>
//         <Text style={styles.subtitle}>Scan History & Analytics</Text>
//       </View>

//       {/* Statistics */}
//       <View style={styles.stats}>
//         <View style={styles.statCard}><Text style={styles.statNumber}>{totalScans}</Text><Text style={styles.statLabel}>Total Scans</Text></View>
//         <View style={styles.statCard}><Text style={[styles.statNumber, { color: getStatusColor(true) }]}>{validScans}</Text><Text style={styles.statLabel}>Valid Scans</Text></View>
//         <View style={styles.statCard}><Text style={[styles.statNumber, { color: getStatusColor(false) }]}>{invalidScans}</Text><Text style={styles.statLabel}>Invalid Scans</Text></View>
//       </View>

//       {/* Actions */}
//       <View style={styles.actions}>
//         <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/scanner')}>
//           <Ionicons name="qr-code-outline" size={22} color="white" /><Text style={styles.actionButtonText}>New Scan</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={refreshHistory}>
//           <Ionicons name="refresh-outline" size={22} color="#374151" /><Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Refresh</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]} onPress={exportToXLSX}>
//           <Ionicons name="download-outline" size={22} color="#374151" /><Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Export</Text>
//         </TouchableOpacity>
//       </View>

//       {/* List Header */}
//       <Text style={styles.listTitle}>Recent Activity</Text>

//       {/* Scan History List */}
//       <ScrollView contentContainerStyle={styles.listContainer}>
//         {scanHistory.length === 0 ? (
//           <View style={styles.emptyState}>
//             <Ionicons name="documents-outline" size={60} color="#cbd5e1" /><Text style={styles.emptyStateText}>No Scan History</Text><Text style={styles.emptyStateSubtext}>New scans will appear here.</Text>
//           </View>
//         ) : (
//           scanHistory.map(scan => (
//             <View key={scan.id} style={styles.scanItem}>
//               <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(scan.isValid) }]} />
//               <View style={styles.scanInfo}>
//                 <Text style={styles.username}>{scan.username}</Text>
//                 <Text style={styles.timestamp}>{scan.timestamp.toLocaleString()}</Text>
//                 <Text style={styles.qrData} numberOfLines={1}>{scan.qrData}</Text>
//               </View>
//               <View style={styles.statusContainer}>
//                 <Ionicons name={scan.isValid ? 'checkmark-circle' : 'close-circle'} size={24} color={getStatusColor(scan.isValid)} />
//               </View>
//             </View>
//           ))
//         )}
//       </ScrollView>
//     </View>
//   );
// }

// // Styles remain the same
// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: '#f1f5f9' },
//     header: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 24, backgroundColor: '#1f2937', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
//     headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
//     title: { fontSize: 32, fontWeight: 'bold', color: 'white' },
//     subtitle: { fontSize: 16, color: '#9ca3af' },
//     logoutButton: { padding: 8 },
//     stats: { flexDirection: 'row', paddingHorizontal: 16, gap: 12, marginTop: -20, marginBottom: 16 },
//     statCard: { flex: 1, padding: 16, backgroundColor: 'white', borderRadius: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
//     statNumber: { fontSize: 28, fontWeight: 'bold', color: '#1f2937' },
//     statLabel: { fontSize: 12, color: '#6b7280', fontWeight: '500', marginTop: 4, textTransform: 'uppercase' },
//     actions: { flexDirection: 'row', paddingHorizontal: 16, gap: 12 },
//     actionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderRadius: 12, backgroundColor: '#3b82f6', gap: 8 },
//     actionButtonText: { color: 'white', fontWeight: '600', fontSize: 16 },
//     secondaryButton: { backgroundColor: '#e5e7eb' },
//     secondaryButtonText: { color: '#374151' },
//     listTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', paddingHorizontal: 20, marginTop: 24, marginBottom: 12 },
//     listContainer: { paddingHorizontal: 16, paddingBottom: 24 },
//     emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
//     emptyStateText: { fontSize: 18, fontWeight: '600', color: '#6b7280', marginTop: 16 },
//     emptyStateSubtext: { fontSize: 14, color: '#9ca3af', marginTop: 4 },
//     scanItem: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 12, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2, overflow: 'hidden' },
//     statusIndicator: { width: 6 },
//     scanInfo: { flex: 1, padding: 16 },
//     username: { fontSize: 16, fontWeight: 'bold', color: '#1f2937', marginBottom: 4 },
//     timestamp: { fontSize: 12, color: '#6b7280', marginBottom: 8 },
//     qrData: { fontSize: 12, color: '#9ca3af', fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
//     statusContainer: { padding: 16, justifyContent: 'center', alignItems: 'center' },
// });

// File: AdminScreen.tsx

// File: AdminScreen.tsx



// import { Ionicons } from '@expo/vector-icons';
// import { cacheDirectory, EncodingType, writeAsStringAsync } from 'expo-file-system/legacy';
// import { router, useFocusEffect } from 'expo-router';
// import * as Sharing from 'expo-sharing';
// import React, { useCallback, useState } from 'react';
// import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import * as XLSX from 'xlsx';
// import { getScanHistory, isAdminUser, logout, Scan, clearScanHistory } from '../utils/auth';

// // Get screen dimensions for creating a truly adaptive UI
// const { width, fontScale } = Dimensions.get('window');

// // Helper function for responsive font sizing
// const responsiveFontSize = (size: any) => {
//   const scale = width / 375; // Base width for scaling
//   return Math.round((size * scale) / fontScale);
// };

// export default function AdminScreen() {
//   const [scanHistory, setScanHistory] = useState<Scan[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   const refreshHistory = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const history = await getScanHistory();
//       // Ensure history is sorted upon fetch/refresh
//       const sortedHistory = history.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
//       setScanHistory(sortedHistory);
//     } catch (error) {
//       Alert.alert("Error", "Could not fetch scan history from local storage.");
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   useFocusEffect(
//     useCallback(() => {
//       if (!isAdminUser()) {
//         Alert.alert('Access Denied', 'Admin privileges required');
//         router.replace('/admin-login');
//         return;
//       }
//       refreshHistory();
//     }, [refreshHistory])
//   );

//   const handleLogout = () => {
//     logout();
//     router.replace('/admin-login');
//   };

//   const exportToXLSX = async () => {
//     if (scanHistory.length === 0) {
//       Alert.alert('No Data', 'There is no scan history to export.');
//       return;
//     }
//     // ... (export logic remains the same, it's already robust)
//     try {
//       const dataToExport = scanHistory.map(scan => ({
//         Username: scan.username, Timestamp: scan.timestamp.toLocaleString(), 'QR Data': scan.qrData, Status: scan.isValid ? 'Valid' : 'Invalid',
//       }));
//       const ws = XLSX.utils.json_to_sheet(dataToExport);
//       const wb = XLSX.utils.book_new();
//       XLSX.utils.book_append_sheet(wb, ws, 'ScanHistory');
//       const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });
//       const filename = `scan_history_${new Date().toISOString().split('T')[0]}.xlsx`;
//       const uri = cacheDirectory + filename;
//       await writeAsStringAsync(uri, wbout, { encoding: EncodingType.Base64 });
//       if (await Sharing.isAvailableAsync()) {
//         await Sharing.shareAsync(uri, { mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', dialogTitle: 'Export Scan History' });
//       } else {
//         Alert.alert("Sharing isn't available on your device.");
//       }
//     } catch (error: any) {
//       console.error('Export Error:', error);
//       Alert.alert('Export Failed', `An error occurred: ${error.message || 'Please try again.'}`);
//     }
//   };

//   const totalScans = scanHistory.length;
//   const validScans = scanHistory.filter(scan => scan.isValid).length;
//   const invalidScans = totalScans - validScans;
  
//   const getStatusColor = (isValid: boolean) => (isValid ? '#28a745' : '#dc3545');

//   // Actions are defined in an array for cleaner rendering
//     const actions = [
//       { title: 'Refresh', icon: 'refresh-outline', onPress: refreshHistory },
//       { title: 'Export Scans', icon: 'download-outline', onPress: exportToXLSX },
//       { title: 'Upload Users', icon: 'person-add-outline', onPress: () => router.push('/userUpload') }
//     ];

//   return (
//     <View style={styles.container}>
//       {/* --- HEADER --- */}
//       <View style={styles.header}>
//         <Text style={styles.title}>Dashboard</Text>
//         <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
//           <Ionicons name="log-out-outline" size={responsiveFontSize(26)} color="#374151" />
//         </TouchableOpacity>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContent}>
//         {/* --- STATS SECTION --- */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Statistics</Text>
//           <View style={styles.statsContainer}>
//             <View style={styles.statCard}><Text style={styles.statNumber}>{totalScans}</Text><Text style={styles.statLabel}>Total Scans</Text></View>
//             <View style={styles.statCard}><Text style={[styles.statNumber, { color: getStatusColor(true) }]}>{validScans}</Text><Text style={styles.statLabel}>Valid Scans</Text></View>
//             <View style={styles.statCard}><Text style={[styles.statNumber, { color: getStatusColor(false) }]}>{invalidScans}</Text><Text style={styles.statLabel}>Invalid Scans</Text></View>
//           </View>
//         </View>

//         {/* --- ACTIONS SECTION --- */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Actions</Text>
//           <View style={styles.actionsContainer}>
//             {actions.map((action, index) => (
//               <TouchableOpacity key={action.title} style={[styles.actionItem, index === actions.length - 1 && styles.actionItemLast]} onPress={action.onPress}>
//                 <Ionicons name={action.icon as any} size={responsiveFontSize(22)} color="#3b82f6" />
//                 <Text style={styles.actionItemText}>{action.title}</Text>
//                 <Ionicons name="chevron-forward-outline" size={responsiveFontSize(20)} color="#9ca3af" />
//               </TouchableOpacity>
              
//             ))}
//           </View>
//         </View>

//         {/* --- HISTORY SECTION --- */}
//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Recent Activity</Text>
//           {scanHistory.length === 0 ? (
//             <View style={styles.emptyState}>
//               <Ionicons name="documents-outline" size={responsiveFontSize(50)} color="#cbd5e1" />
//               <Text style={styles.emptyStateText}>No scans to show</Text>
//               <Text style={styles.emptyStateSubtext}>Press "New Scan" to get started.</Text>
//             </View>
//           ) : (
//             <View style={styles.historyContainer}>
//               {scanHistory.map(scan => (
//                 <View key={scan.id} style={styles.scanItem}>
//                   <Ionicons name={scan.isValid ? 'checkmark-circle' : 'close-circle'} size={responsiveFontSize(32)} color={getStatusColor(scan.isValid)} />
//                   <View style={styles.scanInfo}>
//                     <Text style={styles.username}>{scan.username}</Text>
//                     <Text style={styles.timestamp}>{scan.timestamp.toLocaleString()}</Text>
//                   </View>
//                 </View>
//               ))}
//             </View>
//           )}
//         </View>
//       </ScrollView>
      
//       {/* --- FLOATING ACTION BUTTON (FAB) --- */}
//       <TouchableOpacity style={styles.fab} onPress={() => router.push('/scanner')}>
//         <Ionicons name="qr-code-outline" size={responsiveFontSize(28)} color="white" />
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f4f5f7' },
//   header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, paddingBottom: 16, paddingHorizontal: '5%', backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
//   title: { fontSize: responsiveFontSize(32), fontWeight: 'bold', color: '#111827' },
//   logoutButton: { padding: 8 },
//   scrollContent: { paddingBottom: 100 }, // Padding to ensure content isn't hidden by the FAB
//   section: { marginTop: 24 },
//   sectionTitle: { fontSize: responsiveFontSize(16), fontWeight: '600', color: '#6b7280', paddingHorizontal: '5%', marginBottom: 12, textTransform: 'uppercase' },
//   statsContainer: { flexDirection: 'row', paddingHorizontal: '5%', gap: width * 0.03 },
//   statCard: { flex: 1, padding: '4%', backgroundColor: 'white', borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
//   statNumber: { fontSize: responsiveFontSize(28), fontWeight: 'bold', color: '#111827' },
//   statLabel: { fontSize: responsiveFontSize(12), color: '#6b7280', marginTop: 4 },
//   actionsContainer: { marginHorizontal: '5%', backgroundColor: 'white', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
//   actionItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
//   actionItemLast: { borderBottomWidth: 0 },
//   actionItemText: { flex: 1, fontSize: responsiveFontSize(16), color: '#374151', marginLeft: 16 },
//   historyContainer: { marginHorizontal: '5%', gap: 10 },
//   scanItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
//   scanInfo: { flex: 1, marginLeft: 16 },
//   username: { fontSize: responsiveFontSize(16), fontWeight: '600', color: '#111827' },
//   timestamp: { fontSize: responsiveFontSize(13), color: '#6b7280', marginTop: 2 },
//   emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40, backgroundColor: 'white', marginHorizontal: '5%', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
//   emptyStateText: { fontSize: responsiveFontSize(18), fontWeight: '600', color: '#6b7280', marginTop: 12 },
//   emptyStateSubtext: { fontSize: responsiveFontSize(14), color: '#9ca3af', marginTop: 4 },
//   fab: { position: 'absolute', bottom: 30, right: 30, width: 60, height: 60, borderRadius: 30, backgroundColor: '#3b82f6', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 8 },
// });

import { Ionicons } from '@expo/vector-icons';
import { cacheDirectory, EncodingType, writeAsStringAsync } from 'expo-file-system/legacy';
import { router, useFocusEffect } from 'expo-router';
import * as Sharing from 'expo-sharing';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import * as XLSX from 'xlsx';
import { clearScanHistory, getScanHistory, isAdminUser, logout, Scan } from '../utils/auth';

// Get screen dimensions for creating a truly adaptive UI
const { width, fontScale } = Dimensions.get('window');

// Helper function for responsive font sizing
const responsiveFontSize = (size: number) => {
  const scale = width / 375; // Base width for scaling
  return Math.round((size * scale) / fontScale);
};

export default function AdminScreen() {
  const [scanHistory, setScanHistory] = useState<Scan[]>([]);
  // Add a loading state to give feedback to the user while fetching data
  const [isLoading, setIsLoading] = useState(true);

  // --- CRITICAL FIX ---
  // The refresh function is now ASYNC to correctly await data from AsyncStorage.
  const refreshHistory = useCallback(async () => {
    setIsLoading(true); // Show loading indicator
    try {
      // Await the promise from getScanHistory to get the actual array of scans
      const history = await getScanHistory(); 
      setScanHistory(history); // Set the state with the fetched data
    } catch (error) {
      Alert.alert("Error", "Could not fetch scan history from local storage.");
    } finally {
      setIsLoading(false); // Hide loading indicator once done
    }
  }, []);

  useFocusEffect(
    // This hook now correctly calls the async refresh function each time the screen is focused
    useCallback(() => {
      if (!isAdminUser()) {
        Alert.alert('Access Denied', 'Admin privileges required');
        router.replace('/admin-login');
        return;
      }
      refreshHistory();
    }, [refreshHistory])
  );

  const handleLogout = () => {
    logout();
    router.replace('/admin-login');
  };

  const exportToXLSX = async () => {
    if (scanHistory.length === 0) {
      Alert.alert('No Data', 'There is no scan history to export.');
      return;
    }
    try {
        const dataToExport = scanHistory.map(scan => ({
            Username: scan.username, 
            Timestamp: scan.timestamp.toLocaleString(), 
            'QR Data': scan.qrData, 
            Status: scan.isValid ? 'Valid' : 'Invalid',
        }));
        const ws = XLSX.utils.json_to_sheet(dataToExport);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'ScanHistory');
        const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });
        const filename = `scan_history_${new Date().toISOString().split('T')[0]}.xlsx`;
        const uri = cacheDirectory + filename;
        await writeAsStringAsync(uri, wbout, { encoding: EncodingType.Base64 });
        if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(uri, { mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', dialogTitle: 'Export Scan History' });
        } else {
            Alert.alert("Sharing isn't available on your device.");
        }
    } catch (error: any) {
        Alert.alert('Export Failed', `An error occurred: ${error.message || 'Please try again.'}`);
    }
  };

  const handleClearHistory = () => {
    Alert.alert(
      "Clear All Scan History",
      "This action cannot be undone. Are you sure you want to delete all locally stored scan records?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            setIsLoading(true);
            await clearScanHistory();
            await refreshHistory(); // Re-fetch the (now empty) history to confirm
            Alert.alert("Success", "Scan history has been cleared.");
          },
        },
      ]
    );
  };

  const totalScans = scanHistory.length;
  const validScans = scanHistory.filter(scan => scan.isValid).length;
  const invalidScans = totalScans - validScans;
  const getStatusColor = (isValid: boolean) => (isValid ? '#28a745' : '#dc3545');

  const actions = [
    { title: 'Refresh', icon: 'refresh-outline', onPress: refreshHistory },
    { title: 'Export Scans', icon: 'download-outline', onPress: exportToXLSX },
    { title: 'Upload Users', icon: 'person-add-outline', onPress: () => router.push('/userUpload') },
    { title: 'Clear History', icon: 'trash-outline', onPress: handleClearHistory, color: '#dc3545' },
  ];

  return (
    <View style={styles.container}>
      {/* --- HEADER --- */}
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={responsiveFontSize(26)} color="#374151" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* --- STATS SECTION --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Statistics</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}><Text style={styles.statNumber}>{totalScans}</Text><Text style={styles.statLabel}>Total Scans</Text></View>
            <View style={styles.statCard}><Text style={[styles.statNumber, { color: getStatusColor(true) }]}>{validScans}</Text><Text style={styles.statLabel}>Valid Scans</Text></View>
            <View style={styles.statCard}><Text style={[styles.statNumber, { color: getStatusColor(false) }]}>{invalidScans}</Text><Text style={styles.statLabel}>Invalid Scans</Text></View>
          </View>
        </View>

        {/* --- ACTIONS SECTION --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actions</Text>
          <View style={styles.actionsContainer}>
            {actions.map((action, index) => (
              <TouchableOpacity key={action.title} style={[styles.actionItem, index === actions.length - 1 && styles.actionItemLast]} onPress={action.onPress}>
                <Ionicons name={action.icon as any} size={responsiveFontSize(22)} color={action.color || '#3b82f6'} />
                <Text style={[styles.actionItemText, action.color && { color: action.color }]}>{action.title}</Text>
                <Ionicons name="chevron-forward-outline" size={responsiveFontSize(20)} color="#9ca3af" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* --- HISTORY SECTION --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {/* Show a loading indicator while fetching data from AsyncStorage */}
          {isLoading ? (
            <ActivityIndicator size="large" color="#3b82f6" style={{ marginVertical: 40 }} />
          ) : scanHistory.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="documents-outline" size={responsiveFontSize(50)} color="#cbd5e1" />
              <Text style={styles.emptyStateText}>No scans to show</Text>
              <Text style={styles.emptyStateSubtext}>Press "New Scan" to get started.</Text>
            </View>
          ) : (
            <View style={styles.historyContainer}>
              {scanHistory.map(scan => (
                <View key={scan.id} style={styles.scanItem}>
                  <Ionicons name={scan.isValid ? 'checkmark-circle' : 'close-circle'} size={responsiveFontSize(32)} color={getStatusColor(scan.isValid)} />
                  <View style={styles.scanInfo}>
                    <Text style={styles.username}>{scan.username}</Text>
                    <Text style={styles.timestamp}>{scan.timestamp.toLocaleString()}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
      
      {/* --- FLOATING ACTION BUTTON (FAB) --- */}
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/scanner')}>
        <Ionicons name="qr-code-outline" size={responsiveFontSize(28)} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f5f7' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, paddingBottom: 16, paddingHorizontal: '5%', backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  title: { fontSize: responsiveFontSize(32), fontWeight: 'bold', color: '#111827' },
  logoutButton: { padding: 8 },
  scrollContent: { paddingBottom: 100 },
  section: { marginTop: 24 },
  sectionTitle: { fontSize: responsiveFontSize(16), fontWeight: '600', color: '#6b7280', paddingHorizontal: '5%', marginBottom: 12, textTransform: 'uppercase' },
  statsContainer: { flexDirection: 'row', paddingHorizontal: '5%', gap: width * 0.03 },
  statCard: { flex: 1, padding: '4%', backgroundColor: 'white', borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
  statNumber: { fontSize: responsiveFontSize(28), fontWeight: 'bold', color: '#111827' },
  statLabel: { fontSize: responsiveFontSize(12), color: '#6b7280', marginTop: 4 },
  actionsContainer: { marginHorizontal: '5%', backgroundColor: 'white', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  actionItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  actionItemLast: { borderBottomWidth: 0 },
  actionItemText: { flex: 1, fontSize: responsiveFontSize(16), color: '#374151', marginLeft: 16 },
  historyContainer: { marginHorizontal: '5%', gap: 10 },
  scanItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  scanInfo: { flex: 1, marginLeft: 16 },
  username: { fontSize: responsiveFontSize(16), fontWeight: '600', color: '#111827' },
  timestamp: { fontSize: responsiveFontSize(13), color: '#6b7280', marginTop: 2 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40, backgroundColor: 'white', marginHorizontal: '5%', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  emptyStateText: { fontSize: responsiveFontSize(18), fontWeight: '600', color: '#6b7280', marginTop: 12 },
  emptyStateSubtext: { fontSize: responsiveFontSize(14), color: '#9ca3af', marginTop: 4 },
  fab: { position: 'absolute', bottom: 30, right: 30, width: 60, height: 60, borderRadius: 30, backgroundColor: '#3b82f6', justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 8 },
});