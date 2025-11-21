import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
    Alert,
    Button,
    Image,
    ScrollView,
    StyleSheet,
    TextInput,
    View
} from 'react-native';
import { getNotesForUser, saveNotesForUser } from '../storage/notes';

export default function EditNote({ route, navigation, currentUser }) {
  const existingNote = route.params?.note || null;

  const [title, setTitle] = useState(existingNote?.title || '');
  const [body, setBody] = useState(existingNote?.body || '');
  const [imageUri, setImageUri] = useState(existingNote?.imageUri || '');

  async function handleSave() {
    const now = Date.now();
    const notes = await getNotesForUser(currentUser.username);

    if (existingNote) {
      const updated = notes.map((n) => {
        if (n.id === existingNote.id) {
          return {
            ...n,
            title,
            body,
            imageUri,
            lastUpdated: now,
          };
        }
        return n;
      });
      await saveNotesForUser(currentUser.username, updated);
    } else {
      const newNote = {
        id: String(now),
        title,
        body,
        imageUri,
        lastUpdated: now,
      };
      const updated = [...notes, newNote];
      await saveNotesForUser(currentUser.username, updated);
    }

    navigation.goBack();
  }

  async function handleDelete() {
    if (!existingNote) {
      navigation.goBack();
      return;
    }

    const notes = await getNotesForUser(currentUser.username);
    const filtered = notes.filter((n) => n.id !== existingNote.id);
    await saveNotesForUser(currentUser.username, filtered);
    navigation.goBack();
  }

  async function pickFromGallery() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need access to your photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  }

  async function takePhoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need access to your camera.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.body}
        placeholder="Body"
        multiline
        value={body}
        onChangeText={setBody}
      />

      <View style={styles.imageButtons}>
        <Button title="From Gallery" onPress={pickFromGallery} />
        <View style={{ width: 10 }} />
        <Button title="From Camera" onPress={takePhoto} />
      </View>

      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.imagePreview} />
      ) : null}

      <View style={styles.actions}>
        <Button title="Save" onPress={handleSave} />
      </View>

      {existingNote ? (
        <View style={styles.deleteButton}>
          <Button
            title="Delete"
            color="red"
            onPress={handleDelete}
          />
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f6f6f6',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  body: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
    minHeight: 120,
    textAlignVertical: 'top',
  },
  imageButtons: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 6,
    marginBottom: 10,
  },
  actions: {
    marginTop: 4,
  },
  deleteButton: {
    marginTop: 10,
  },
});