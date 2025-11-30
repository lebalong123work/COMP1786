import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Button,
  ScrollView,
  StyleSheet,
  Alert,
  Image
} from 'react-native';
import DatabaseHelper from '../database/DatabaseHelper';

export default function HikeDetailScreen({ navigation, route }) {
  const { hikeId } = route.params;
  const [hike, setHike] = useState(null);
  const [observations, setObservations] = useState([]);

  useEffect(() => {
    loadHikeDetails();
  }, [hikeId]);

  const loadHikeDetails = async () => {
    try {
      await DatabaseHelper.initDatabase();
      const hikeData = await DatabaseHelper.getHikeById(hikeId);
      if (hikeData) {
        setHike(hikeData);
        const obs = await DatabaseHelper.getAllObservationsForHike(hikeId);
        setObservations(obs);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load hike details');
    }
  };

  const handleEdit = () => {
    navigation.navigate('AddHike', { hikeId });
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Hike',
      'Are you sure you want to delete this hike? This will also delete all observations.',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await DatabaseHelper.deleteHike(hikeId);
              Alert.alert('Success', 'Hike deleted successfully');
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete hike');
            }
          }
        }
      ]
    );
  };

  if (!hike) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {hike.photo && (
          <View style={styles.photoContainer}>
            <Image source={{ uri: hike.photo }} style={styles.photo} />
          </View>
        )}

        <View style={styles.detailRow}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{hike.name}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>{hike.location}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{hike.date}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Length:</Text>
          <Text style={styles.value}>{hike.length} km</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Difficulty:</Text>
          <Text style={styles.value}>{hike.difficulty}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Parking:</Text>
          <Text style={styles.value}>{hike.parking}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Description:</Text>
          <Text style={styles.value}>{hike.description || 'N/A'}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Weather Forecast:</Text>
          <Text style={styles.value}>{hike.custom1 || 'N/A'}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Gear Needed:</Text>
          <Text style={styles.value}>{hike.custom2 || 'N/A'}</Text>
        </View>

        {observations.length > 0 && (
          <View style={styles.observationsSection}>
            <Text style={styles.sectionTitle}>Observations:</Text>
            {observations.map((obs) => (
              <View key={obs.id} style={styles.observationItem}>
                <Text style={styles.obsText}>{obs.observation}</Text>
                <Text style={styles.obsTime}>{obs.time}</Text>
                {obs.comments && (
                  <Text style={styles.obsComments}>{obs.comments}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title="Edit"
            onPress={handleEdit}
            color="#2196F3"
          />
          <View style={styles.spacing} />
          <Button
            title="Delete"
            onPress={handleDelete}
            color="#f44336"
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  content: {
    padding: 16
  },
  detailRow: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
    borderRadius: 8,
    elevation: 1
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 4
  },
  value: {
    fontSize: 16,
    color: '#000'
  },
  observationsSection: {
    marginTop: 16,
    marginBottom: 16
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8
  },
  observationItem: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    elevation: 1
  },
  obsText: {
    fontSize: 16,
    marginBottom: 4
  },
  obsTime: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4
  },
  obsComments: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic'
  },
  buttonContainer: {
    marginTop: 16
  },
  spacing: {
    height: 8
  },
  photoContainer: {
    marginBottom: 16,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84
  },
  photo: {
    width: '100%',
    height: 250,
    resizeMode: 'cover'
  }
});

