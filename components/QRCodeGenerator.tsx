// import React, { useEffect, useState } from 'react';
// import { StyleSheet, Text, View } from 'react-native';
// import QRCodeSVG from 'react-native-qrcode-svg';

// interface QRCodeGeneratorProps {
//   username: string;
// }

// export default function QRCodeGenerator({ username }: QRCodeGeneratorProps) {
//   const [qrData, setQrData] = useState('Loading...');

//   useEffect(() => {
//     const generateQRData = () => {
//       if (!username || username === 'User') {
//         setQrData('Waiting for user data...');
//         return;
//       }

//       const timestamp = Math.floor(Date.now() / (5 * 60 * 1000)); // Change every 5 minutes
//       const randomString = Math.random().toString(36).substr(2, 9);
//       const data = `${username}-${timestamp}-${randomString}`;
//       setQrData(data);
//     };

//     generateQRData();
//     const interval = setInterval(generateQRData, 5 * 60 * 1000); // Update every 5 minutes

//     return () => clearInterval(interval);
//   }, [username]);

//   // Add a fallback for empty data
//   if (!qrData || qrData === 'Loading...' || qrData === 'Waiting for user data...') {
//     return (
//       <View style={styles.container}>
//         <Text style={styles.loadingText}>Generating QR code...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <QRCodeSVG
//         value={qrData}
//         size={200}
//         color="black"
//         backgroundColor="white"
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: 'white',
//     borderRadius: 12,
//     marginVertical: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     minHeight: 240, // Ensure consistent height
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   loadingText: {
//     color: '#666',
//     fontSize: 16,
//     textAlign: 'center',
//   },
// });

import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import QRCodeSVG from 'react-native-qrcode-svg';

interface QRCodeGeneratorProps {
  username: string;
}

export default function QRCodeGenerator({ username }: QRCodeGeneratorProps) {
  const [qrData, setQrData] = useState('Loading...');

  useEffect(() => {
    const generateQRData = () => {
      if (!username || username === 'User') {
        setQrData('Waiting for user data...');
        return;
      }

      const timestamp = Math.floor(Date.now() / (5 * 60 * 1000)); // Change every 5 minutes
      const randomString = Math.random().toString(36).substr(2, 9);
      const data = `${username}-${timestamp}-${randomString}`;
      setQrData(data);
    };

    generateQRData();
    const interval = setInterval(generateQRData, 5 * 60 * 1000); // Update every 5 minutes

    return () => clearInterval(interval);
  }, [username]);

  // Add a fallback for empty data
  if (!qrData || qrData === 'Loading...' || qrData === 'Waiting for user data...') {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Generating QR code...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <QRCodeSVG
        value={qrData}
        size={180} // Slightly smaller for better fit
        color="#2c3e50"
        backgroundColor="transparent"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 180,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  loadingText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
});