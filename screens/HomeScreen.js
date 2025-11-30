import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Button,
  Alert,
  StyleSheet,
  Image
} from 'react-native';
import DatabaseHelper from '../database/DatabaseHelper';

export default function HomeScreen({ navigation }) {
  const [hikes, setHikes] = useState([]);

  useEffect(() => {
    loadHikes();
    const unsubscribe = navigation.addListener('focus', () => {
      loadHikes();
    });
    return unsubscribe;
  }, [navigation]);

  const loadHikes = async () => {
    try {
      await DatabaseHelper.initDatabase();
      const allHikes = await DatabaseHelper.getAllHikes();
      setHikes(allHikes);
    } catch (error) {
      Alert.alert('Error', 'Failed to load hikes');
    }
  };

  const handleResetAll = () => {
    Alert.alert(
      'Reset Hike Database?',
      'This will permanently delete all hikes and observations. This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Reset All Data',
          style: 'destructive',
          onPress: async () => {
            try {
              await DatabaseHelper.initDatabase();
              await DatabaseHelper.deleteAllHikes();
              Alert.alert('Success', 'Database reset successfully');
              loadHikes();
            } catch (error) {
              console.error('Reset error:', error);
              Alert.alert('Error', `Failed to reset database: ${error.message || error}`);
            }
          }
        }
      ]
    );
  };

  const renderHikeItem = ({ item }) => (
    <TouchableOpacity
      style={styles.hikeItem}
      onPress={() => navigation.navigate('HikeDetail', { hikeId: item.id })}
    >
      {item.photo && (
        <Image source={{ uri: item.photo }} style={styles.hikeThumbnail} />
      )}
      <View style={styles.hikeInfo}>
        <Text style={styles.hikeName}>{item.name}</Text>
        <Text style={styles.hikeLocation}>{item.location}</Text>
        <Text style={styles.hikeDate}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Button
          title="Add Hike"
          onPress={() => navigation.navigate('AddHike')}
          color="#4CAF50"
        />
        <View style={styles.spacing} />
        <Button
          title="Reset All"
          onPress={handleResetAll}
          color="#f44336"
        />
      </View>

      {hikes.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No hikes found. Add your first hike!</Text>
        </View>
      ) : (
        <FlatList
          data={hikes}
          renderItem={renderHikeItem}
          keyExtractor={(item) => item.id.toString()}
          style={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5'
  },
  buttonContainer: {
    marginBottom: 16
  },
  spacing: {
    height: 8
  },
  list: {
    flex: 1
  },
  hikeItem: {
    backgroundColor: '#fff',
    marginBottom: 8,
    borderRadius: 8,
    elevation: 2,
    overflow: 'hidden',
    flexDirection: 'row'
  },
  hikeThumbnail: {
    width: 100,
    height: 100,
    resizeMode: 'cover'
  },
  hikeInfo: {
    flex: 1,
    padding: 16,
    justifyContent: 'center'
  },
  hikeName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4
  },
  hikeLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2
  },
  hikeDate: {
    fontSize: 12,
    color: '#999'
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyText: {
    fontSize: 16,
    color: '#999'
  }
});

