import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Switch,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Image
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import DatabaseHelper from '../database/DatabaseHelper';

export default function AddHikeScreen({ navigation, route }) {
  const editHikeId = route?.params?.hikeId;
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [length, setLength] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [parking, setParking] = useState(false);
  const [description, setDescription] = useState('');
  const [custom1, setCustom1] = useState('');
  const [custom2, setCustom2] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    if (editHikeId) {
      loadHikeData();
    }
  }, [editHikeId]);

  const loadHikeData = async () => {
    try {
      await DatabaseHelper.initDatabase();
      const hike = await DatabaseHelper.getHikeById(editHikeId);
      if (hike) {
        setName(hike.name);
        setLocation(hike.location);
        setDate(hike.date);
        setLength(hike.length);
        setDifficulty(hike.difficulty);
        setParking(hike.parking === 'Yes');
        setDescription(hike.description || '');
        setCustom1(hike.custom1 || '');
        setCustom2(hike.custom2 || '');
        setPhoto(hike.photo || null);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load hike data');
    }
  };

  const handleTakePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Camera permission is required to take photos');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setPhoto(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const handleSelectPhoto = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Media library permission is required to select photos');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setPhoto(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to select photo');
    }
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const day = selectedDate.getDate();
      const month = selectedDate.getMonth() + 1;
      const year = selectedDate.getFullYear();
      setDate(`${day}/${month}/${year}`);
    }
  };

  const validateInput = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Hike Name is required');
      return false;
    }
    if (!location.trim()) {
      Alert.alert('Validation Error', 'Location is required');
      return false;
    }
    if (!date.trim()) {
      Alert.alert('Validation Error', 'Date of Hike is required');
      return false;
    }
    if (!length.trim()) {
      Alert.alert('Validation Error', 'Hike Length is required');
      return false;
    }
    if (isNaN(parseFloat(length))) {
      Alert.alert('Validation Error', 'Hike Length must be a valid number');
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validateInput()) {
      return;
    }

    if (editHikeId) {
      updateHike();
    } else {
      navigation.navigate('Confirmation', {
        name,
        location,
        date,
        length,
        difficulty,
        parking: parking ? 'Yes' : 'No',
        description,
        custom1,
        custom2,
        photo
      });
    }
  };

  const updateHike = async () => {
    try {
      await DatabaseHelper.initDatabase();
      const hike = {
        id: editHikeId,
        name,
        location,
        date,
        length,
        difficulty,
        parking: parking ? 'Yes' : 'No',
        description,
        custom1,
        custom2,
        photo: photo || ''
      };
      await DatabaseHelper.updateHike(hike);
      Alert.alert('Success', 'Hike Updated Successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to update hike');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Hike Name *</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="e.g., Snowdon Summit Trail"
        />

        <Text style={styles.label}>Location *</Text>
        <TextInput
          style={styles.input}
          value={location}
          onChangeText={setLocation}
          placeholder="e.g., Snowdonia National Park"
        />

        <Text style={styles.label}>Date of Hike *</Text>
        <TouchableOpacity onPress={() => setShowDatePicker(true)}>
          <TextInput
            style={styles.input}
            value={date}
            placeholder="Pick a date"
            editable={false}
          />
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={new Date()}
            mode="date"
            display="default"
            onChange={handleDateChange}
          />
        )}

        <Text style={styles.label}>Hike Length (km) *</Text>
        <TextInput
          style={styles.input}
          value={length}
          onChangeText={setLength}
          placeholder="0"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Difficulty Level *</Text>
        <View style={styles.pickerContainer}>
          <Button
            title={difficulty === 'Easy' ? '✓ Easy' : 'Easy'}
            onPress={() => setDifficulty('Easy')}
            color={difficulty === 'Easy' ? '#4CAF50' : '#ccc'}
          />
          <Button
            title={difficulty === 'Moderate' ? '✓ Moderate' : 'Moderate'}
            onPress={() => setDifficulty('Moderate')}
            color={difficulty === 'Moderate' ? '#4CAF50' : '#ccc'}
          />
          <Button
            title={difficulty === 'Hard' ? '✓ Hard' : 'Hard'}
            onPress={() => setDifficulty('Hard')}
            color={difficulty === 'Hard' ? '#4CAF50' : '#ccc'}
          />
        </View>

        <View style={styles.switchContainer}>
          <Text style={styles.label}>Parking Available</Text>
          <Switch
            value={parking}
            onValueChange={setParking}
          />
        </View>

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Additional notes about the hike..."
          multiline
          numberOfLines={3}
        />

        <Text style={styles.label}>Weather Forecast</Text>
        <TextInput
          style={styles.input}
          value={custom1}
          onChangeText={setCustom1}
          placeholder="e.g., Sunny with clouds"
        />

        <Text style={styles.label}>Gear Needed</Text>
        <TextInput
          style={styles.input}
          value={custom2}
          onChangeText={setCustom2}
          placeholder="e.g., Water, Boots, Map"
        />

        <Text style={styles.label}>Photo</Text>
        {photo && (
          <Image source={{ uri: photo }} style={styles.photoPreview} />
        )}
        <View style={styles.photoButtonContainer}>
          <Button
            title="Take Photo"
            onPress={handleTakePhoto}
            color="#FF9800"
          />
          <View style={styles.photoButtonSpacing} />
          <Button
            title="Select Photo"
            onPress={handleSelectPhoto}
            color="#FF9800"
          />
        </View>
        {photo && (
          <Button
            title="Remove Photo"
            onPress={() => setPhoto(null)}
            color="#f44336"
          />
        )}

        <Button
          title={editHikeId ? 'Update Hike' : 'Create Hike'}
          onPress={handleSubmit}
          color="#4CAF50"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  form: {
    padding: 16
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 12,
    marginBottom: 16,
    fontSize: 16
  },
  pickerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top'
  },
  photoPreview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 8,
    resizeMode: 'cover'
  },
  photoButtonContainer: {
    flexDirection: 'row',
    marginBottom: 16
  },
  photoButtonSpacing: {
    width: 8
  }
});

