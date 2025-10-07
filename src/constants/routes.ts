export const routes = {
  main: {
    id: '1',
    name: 'MainLayout',
    stacks: {
      home: { id: '1.1', name: 'Home' },
      payments: { id: '1.2', name: 'Payments' },
      history: { id: '1.3', name: 'History' },
      analytics: { id: '1.4', name: 'Analytics' },
      chats: { id: '1.5', name: 'Chats' },
    },
    screens: {
      notifications: { id: '1.1.1', name: 'Notifications' },
    },
  },
} as const;
