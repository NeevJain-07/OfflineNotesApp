import { useEffect, useMemo, useState } from 'react';
import {
    Button,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import NoteCard from '../components/NoteCard';
import { getNotesForUser } from '../storage/notes';

export default function NotesList({ navigation, currentUser, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('updated'); // 'updated' | 'title'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' | 'desc'

  async function loadNotes() {
    const data = await getNotesForUser(currentUser.username);
    setNotes(data);
  }

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadNotes();
    });
    return unsubscribe;
  }, [navigation, currentUser]);

  const filteredNotes = useMemo(() => {
    const lower = search.toLowerCase();
    let list = notes;

    if (lower) {
      list = list.filter((n) => {
        const title = (n.title || '').toLowerCase();
        const body = (n.body || '').toLowerCase();
        return title.includes(lower) || body.includes(lower);
      });
    }

    const sorted = [...list].sort((a, b) => {
      if (sortBy === 'updated') {
        if (sortOrder === 'desc') {
          return b.lastUpdated - a.lastUpdated;
        }
        return a.lastUpdated - b.lastUpdated;
      } else {
        const t1 = (a.title || '').toLowerCase();
        const t2 = (b.title || '').toLowerCase();
        if (sortOrder === 'asc') {
          return t1.localeCompare(t2);
        }
        return t2.localeCompare(t1);
      }
    });

    return sorted;
  }, [notes, search, sortBy, sortOrder]);

  function toggleUpdatedSort() {
    setSortBy('updated');
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
  }

  function toggleTitleSort() {
    setSortBy('title');
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.welcome}>User: {currentUser.username}</Text>
        <Button title="Logout" onPress={onLogout} />
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search notes..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.sortRow}>
        <View style={styles.sortButtons}>
          <Button
            title={
              sortBy === 'updated'
                ? sortOrder === 'desc'
                  ? 'Updated: Newest → Oldest'
                  : 'Updated: Oldest → Newest'
                : 'Sort by Updated'
            }
            onPress={toggleUpdatedSort}
          />
        </View>
        <View style={styles.sortButtons}>
          <Button
            title={
              sortBy === 'title'
                ? sortOrder === 'asc'
                  ? 'Title: A → Z'
                  : 'Title: Z → A'
                : 'Sort by Title'
            }
            onPress={toggleTitleSort}
          />
        </View>
      </View>

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => navigation.navigate('EditNote', { note: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No notes yet. Create one.</Text>
        }
        contentContainerStyle={
          filteredNotes.length === 0 ? styles.emptyContainer : null
        }
        style={styles.list}
      />

      <View style={styles.addButton}>
        <Button
          title="Add Note"
          onPress={() => navigation.navigate('EditNote')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#f6f6f6',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  welcome: {
    fontSize: 16,
    fontWeight: '600',
  },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sortButtons: {
    flex: 1,
    marginHorizontal: 4,
  },
  list: {
    flex: 1,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  empty: {
    textAlign: 'center',
    color: '#777',
  },
  addButton: {
    marginTop: 10,
  },
});