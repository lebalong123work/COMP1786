import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import AppNavigator from './navigation/AppNavigator';
import DatabaseHelper from './database/DatabaseHelper';

export default function App() {
  useEffect(() => {
    const initDb = async () => {
      try {
        await DatabaseHelper.initDatabase();
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };
    initDb();
  }, []);

  return <AppNavigator />;
}

