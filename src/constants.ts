import { Laptop, OperatingSystem } from './types';

export const MOCK_LAPTOPS: Laptop[] = [
  {
    id: 1,
    name: 'DevBook Pro',
    os: OperatingSystem.MACOS,
    status: 'Online',
    ipAddress: '192.168.1.101',
    imageUrl: 'https://picsum.photos/seed/devbook/400/300',
  },
  {
    id: 2,
    name: 'Gaming Rig',
    os: OperatingSystem.WINDOWS,
    status: 'Online',
    ipAddress: '192.168.1.102',
    imageUrl: 'https://picsum.photos/seed/gamingrig/400/300',
  },
  {
    id: 3,
    name: 'Linux Server',
    os: OperatingSystem.LINUX,
    status: 'Offline',
    ipAddress: '192.168.1.103',
    imageUrl: 'https://picsum.photos/seed/server/400/300',
  },
    {
    id: 4,
    name: 'Work Laptop',
    os: OperatingSystem.WINDOWS,
    status: 'Sleeping',
    ipAddress: '192.168.1.104',
    imageUrl: 'https://picsum.photos/seed/work/400/300',
  },
];
