export interface User {
  id: string;
  username: string;
  role: 'ADMIN' | 'HOSPITAL' | 'SUPPLIER';
  name: string;
  email: string;
}

export interface Drone {
  id: string;
  droneCode: string;
  status: 'Active' | 'Idle' | 'Maintenance';
  batteryLevel: number;
  latitude: number;
  longitude: number;
  maxSpeed: number;
  currentDeliveryId?: string;
}

export interface StatusLog {
  status: string;
  timestamp: string;
  note: string;
}

export interface MedicalRequest {
  id: string;
  hospitalId: string;
  hospitalName: string;
  supplierId?: string;
  supplierName?: string;
  medicineType: string;
  quantity: string;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'pending' | 'approved' | 'packed' | 'dispatched' | 'in_transit' | 'delivered' | 'rejected';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  statusLogs: StatusLog[];
  destLatitude: number;
  destLongitude: number;
}

export interface Delivery {
  id: string;
  requestId: string;
  droneId: string;
  droneCode: string;
  originLatitude: number;
  originLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
  status: string;
  createdAt: string;
  estimatedArrival: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
  targetRole: string;
  targetUserId?: string;
  read: boolean;
  createdAt: string;
}
