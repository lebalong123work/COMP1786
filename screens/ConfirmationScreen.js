import React from 'react';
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

export default function ConfirmationScreen({ navigation, route }) {
  const {
    name,
    location,
    date,
    length,
    difficulty,
    parking,
    description,
    custom1,
    custom2,
    photo
  } = route.params;

  const handleConfirm = async () => {
    try {
      await DatabaseHelper.initDatabase();
      const hike = {
        id: 0,
        name,
        location,
        date,
        length,
        difficulty,
        parking,
        description: description || '',
        custom1: custom1 || '',
        custom2: custom2 || '',
        photo: photo || ''
      };
      await DatabaseHelper.addHike(hike);
      Alert.alert('Success', 'Hike Saved Successfully!');
      navigation.navigate('Home');
    } catch (error) {
      Alert.alert('Error', 'Failed to save hike');
    }
  };

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Confirm Hike Details</Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{name}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>{location}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Date:</Text>
          <Text style={styles.value}>{date}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Length:</Text>
          <Text style={styles.value}>{length} km</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Difficulty:</Text>
          <Text style={styles.value}>{difficulty}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Parking:</Text>
          <Text style={styles.value}>{parking}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Description:</Text>
          <Text style={styles.value}>{description || 'N/A'}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Weather Forecast:</Text>
          <Text style={styles.value}>{custom1 || 'N/A'}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Gear Needed:</Text>
          <Text style={styles.value}>{custom2 || 'N/A'}</Text>
        </View>

        {photo && (
          <View style={styles.detailRow}>
            <Text style={styles.label}>Photo:</Text>
            <Image source={{ uri: photo }} style={styles.photo} />
          </View>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title="Go Back"
            onPress={handleGoBack}
            color="#999"
          />
          <View style={styles.spacing} />
          <Button
            title="Confirm"
            onPress={handleConfirm}
            color="#4CAF50"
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center'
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
  buttonContainer: {
    marginTop: 24
  },
  spacing: {
    height: 8
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginTop: 8,
    resizeMode: 'cover'
  }
});

