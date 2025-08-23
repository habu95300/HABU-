export enum OperatingSystem {
  WINDOWS = 'Windows',
  MACOS = 'macOS',
  LINUX = 'Linux',
}

export interface Laptop {
  id: number;
  name: string;
  os: OperatingSystem;
  status: 'Online' | 'Offline' | 'Sleeping';
  ipAddress: string;
  imageUrl: string;
}
