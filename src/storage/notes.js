import AsyncStorage from '@react-native-async-storage/async-storage';

function keyForUser(username) {
  return `notes_${username}`;
}

export async function getNotesForUser(username) {
  try {
    const json = await AsyncStorage.getItem(keyForUser(username));
    if (json) {
      return JSON.parse(json);
    }
    return [];
  } catch (e) {
    return [];
  }
}

export async function saveNotesForUser(username, notes) {
  try {
    await AsyncStorage.setItem(keyForUser(username), JSON.stringify(notes));
  } catch (e) {
    // ignore
  }
}