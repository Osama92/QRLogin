export interface ScanHistory {
  id: string;
  username: string;
  timestamp: Date;
  qrData: string;
  isValid: boolean;
}

export interface User {
  username: string;
  password: string;
  profilePicture?: string;
}