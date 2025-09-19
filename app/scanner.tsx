// import { CameraView, useCameraPermissions } from 'expo-camera';
// import { router, useFocusEffect } from 'expo-router';
// import React, { useRef, useState } from 'react';
// import { ActivityIndicator, Alert, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { addScanHistory, hasBeenScannedToday, isAdminUser, validateQRCode } from '../utils/auth';

// const { width } = Dimensions.get('window');
// const SCANNER_SIZE = width * 0.7;

// export default function ScanScreen() {
//   const [permission, requestPermission] = useCameraPermissions();
//   const [scanned, setScanned] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const cameraRef = useRef<CameraView>(null);

//   useFocusEffect(
//     React.useCallback(() => {
//       // Check if user is admin when screen comes into focus
//       if (!isAdminUser()) {
//         Alert.alert('Access Denied', 'Admin privileges required');
//         router.replace('/admin-login');
//         return;
//       }
//       setScanned(false);
//     }, [])
//   );


//   const handleBarCodeScanned = ({ data }: { data: string }) => {
//     // Immediately prevent re-triggering while the alert is visible
//     if (scanned) return;
//     setScanned(true);
    
//     setIsLoading(true);

//     // 1. Check if this QR code has already been scanned today
//     if (hasBeenScannedToday(data)) {
//       Alert.alert(
//         'Already Scanned',
//         'This QR code has already been scanned today.',
//         [{
//           text: 'Scan Another',
//           onPress: () => {
//             // Reset the scanner to allow a new scan
//             setScanned(false);
//             setIsLoading(false);
//           },
//         }]
//       );
//       return; // Stop further execution
//     }

//     // 2. If not scanned, proceed with your existing validation
//     try {
//       const parts = data.split('-');
//       if (parts.length < 3) {
//         throw new Error('Invalid QR code format');
//       }

//       const username = parts[0];
//       const isValid = validateQRCode(data, username);

//       // 3. Add to scan history
//       addScanHistory({
//         username,
//         timestamp: new Date(),
//         qrData: data,
//         isValid
//       });

//       Alert.alert(
//         isValid ? 'Scan Successful' : 'Scan Failed',
//         isValid 
//           ? `User: ${username}\nTime: ${new Date().toLocaleTimeString()}`
//           : 'Invalid or expired QR code',
//         [{
//           text: 'OK',
//           onPress: () => {
//             // Reset for the next scan
//             setScanned(false);
//             setIsLoading(false);
//           },
//         }]
//       );
//     } catch (error) {
//       const message = error instanceof Error ? error.message : 'An unknown error occurred.';
//       Alert.alert('Error', message, [{
//         text: 'Try Again',
//         onPress: () => {
//           setScanned(false);
//           setIsLoading(false);
//         },
//       }]);
//     }
//   };
  
//   if (!permission) {
//     return (
//       <View style={styles.centerContainer}>
//         <ActivityIndicator size="large" color="#FFFFFF" />
//         <Text style={styles.centerText}>Requesting camera permission...</Text>
//       </View>
//     );
//   }

//   if (!permission.granted) {
//     return (
//       <View style={styles.centerContainer}>
//         <Text style={styles.permissionText}>Camera permission denied</Text>
//         <TouchableOpacity 
//           style={styles.button}
//           onPress={requestPermission}
//         >
//           <Text style={styles.buttonText}>Grant Permission</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <Text style={styles.title}>Scan QR Code</Text>
//         <Text style={styles.subtitle}>Position the QR code within the frame</Text>
//       </View>

//       <View style={styles.scannerContainer}>
//         <CameraView
//           ref={cameraRef}
//           style={styles.camera}
//           onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
//           barcodeScannerSettings={{
//             barcodeTypes: ["qr"],
//           }}
//         />
        
//         <View style={styles.scannerOverlay}>
//           <View style={styles.scannerFrame}>
//             <View style={styles.cornerTopLeft} />
//             <View style={styles.cornerTopRight} />
//             <View style={styles.cornerBottomLeft} />
//             <View style={styles.cornerBottomRight} />
//           </View>
//           <Text style={styles.scannerGuideText}>Align QR code within this area</Text>
//         </View>

//         {isLoading && (
//           <View style={styles.loadingOverlay}>
//             <ActivityIndicator size="large" color="#007AFF" />
//             <Text style={styles.loadingText}>Processing...</Text>
//           </View>
//         )}
//       </View>

//       <View style={styles.footer}>
//         <TouchableOpacity 
//           style={styles.secondaryButton}
//           onPress={() => router.push('/admin')}
//         >
//           <Text style={styles.secondaryButtonText}>View Scan History</Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity 
//           style={styles.button}
//           onPress={() => router.back()}
//         >
//           <Text style={styles.buttonText}>Back to Admin</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000',
//   },
//   centerContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#000',
//     padding: 20,
//   },
//   centerText: {
//     color: 'white',
//     fontSize: 16,
//     marginTop: 10,
//   },
//   header: {
//     padding: 20,
//     paddingTop: 60,
//     backgroundColor: '#000',
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: 'white',
//     textAlign: 'center',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: 'rgba(255,255,255,0.7)',
//     textAlign: 'center',
//   },
//   scannerContainer: {
//     flex: 1,
//     position: 'relative',
//   },
//   camera: {
//     flex: 1,
//   },
//   scannerOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   scannerFrame: {
//     width: SCANNER_SIZE,
//     height: SCANNER_SIZE,
//     position: 'relative',
//     borderWidth: 2,
//     borderColor: 'rgba(0,0,0,0.6)',
//     borderRadius: 10,
//   },
//   cornerTopLeft: {
//     position: 'absolute',
//     top: -4,
//     left: -4,
//     width: 40,
//     height: 40,
//     borderTopWidth: 6,
//     borderLeftWidth: 6,
//     borderColor: '#007AFF',
//     borderTopLeftRadius: 10,
//   },
//   cornerTopRight: {
//     position: 'absolute',
//     top: -4,
//     right: -4,
//     width: 40,
//     height: 40,
//     borderTopWidth: 6,
//     borderRightWidth: 6,
//     borderColor: '#007AFF',
//     borderTopRightRadius: 10,
//   },
//   cornerBottomLeft: {
//     position: 'absolute',
//     bottom: -4,
//     left: -4,
//     width: 40,
//     height: 40,
//     borderBottomWidth: 6,
//     borderLeftWidth: 6,
//     borderColor: '#007AFF',
//     borderBottomLeftRadius: 10,
//   },
//   cornerBottomRight: {
//     position: 'absolute',
//     bottom: -4,
//     right: -4,
//     width: 40,
//     height: 40,
//     borderBottomWidth: 6,
//     borderRightWidth: 6,
//     borderColor: '#007AFF',
//     borderBottomRightRadius: 10,
//   },
//   scannerGuideText: {
//     color: 'white',
//     fontSize: 14,
//     marginTop: 20,
//     textAlign: 'center',
//     opacity: 0.8,
//   },
//   loadingOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.7)',
//   },
//   loadingText: {
//     color: 'white',
//     marginTop: 16,
//     fontSize: 16,
//   },
//   footer: {
//     padding: 20,
//     backgroundColor: '#000',
//     gap: 12,
//   },
//   button: {
//     backgroundColor: '#007AFF',
//     padding: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   secondaryButton: {
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     padding: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.2)',
//   },
//   secondaryButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   permissionText: {
//     color: 'white',
//     fontSize: 18,
//     marginBottom: 20,
//     textAlign: 'center',
//   },
// });

import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { addScanHistory, hasBeenScannedToday, isAdminUser, validateQRCode } from '../utils/auth';

const { width } = Dimensions.get('window');
const SCANNER_SIZE = width * 0.7;

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!isAdminUser()) {
        Alert.alert('Access Denied', 'Admin privileges required');
        router.replace('/admin-login');
        return;
      }
      // Reset the scanner state every time the screen is focused
      setScanned(false);
      setIsLoading(false);
    }, [])
  );

  // --- CRITICAL FIX ---
  // The handler MUST be declared as 'async' to use 'await' inside it.
  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true); // Prevent multiple scans at once
    setIsLoading(true);

    try {
      // 1. AWAIT the result from AsyncStorage. This pauses the function until we get true/false.
      if (await hasBeenScannedToday(data)) {
        Alert.alert(
          'Already Scanned',
          'This QR code has already been scanned today.',
          [{ text: 'Scan Another', onPress: () => { setScanned(false); setIsLoading(false); }}]
        );
        return; // Stop execution
      }

      // 2. If not scanned, proceed with validation.
      const parts = data.split('-');
      if (parts.length < 3) {
        throw new Error('Invalid QR code format');
      }

      const username = parts[0];
      const isValid = validateQRCode(data, username);

      // 3. AWAIT the save operation to ensure data is stored before proceeding.
      await addScanHistory({
        username,
        timestamp: new Date(),
        qrData: data,
        isValid,
      });

      Alert.alert(
        isValid ? 'Scan Successful' : 'Scan Failed',
        isValid ? `User: ${username}\nTime: ${new Date().toLocaleTimeString()}` : 'Invalid or expired QR code',
        [{ text: 'OK', onPress: () => { setScanned(false); setIsLoading(false); }}]
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An unknown error occurred.';
      Alert.alert('Error', message, [{ text: 'Try Again', onPress: () => { setScanned(false); setIsLoading(false); }}]);
    }
  };
  
  if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.permissionText}>Camera permission is required to scan QR codes.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Scan QR Code</Text>
        <Text style={styles.subtitle}>Position the code inside the frame</Text>
      </View>

      <View style={styles.scannerContainer}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr"],
          }}
        />
        
        <View style={styles.scannerOverlay}>
          <View style={styles.scannerFrame} />
          <Ionicons name="scan-outline" size={SCANNER_SIZE + 40} color="rgba(255, 255, 255, 0.6)" style={{ position: 'absolute' }} />
        </View>

        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#FFFFFF" />
            <Text style={styles.loadingText}>Processing...</Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Ionicons name="arrow-back-outline" size={20} color="white" />
          <Text style={styles.buttonText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  scannerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerFrame: {
    width: SCANNER_SIZE,
    height: SCANNER_SIZE,
    borderWidth: 4,
    borderColor: '#3b82f6', // Use a consistent theme color
    borderRadius: 24, // Softer corners
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  loadingText: {
    color: 'white',
    marginTop: 16,
    fontSize: 16,
  },
  footer: {
    padding: 20,
    paddingTop: 10,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  permissionText: {
    color: 'white',
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
});