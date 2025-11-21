import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.row}>
        {note.imageUri ? (
          <Image source={{ uri: note.imageUri }} style={styles.thumbnail} />
        ) : null}
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {note.title || 'Untitled'}
          </Text>
          <Text style={styles.preview} numberOfLines={2}>
            {note.body || ''}
          </Text>
        </View>
      </View>
      <Text style={styles.date}>
        Last updated: {new Date(note.lastUpdated).toLocaleString()}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 6,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 4,
  },
  preview: {
    color: '#555',
    fontSize: 13,
  },
  date: {
    marginTop: 6,
    fontSize: 11,
    color: '#777',
  },
});