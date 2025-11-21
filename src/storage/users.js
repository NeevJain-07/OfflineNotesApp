import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = 'users';

export async function getUsers() {
  try {
    const json = await AsyncStorage.getItem(USERS_KEY);
    if (json) {
      return JSON.parse(json);
    }
    return [];
  } catch (e) {
    return [];
  }
}

async function saveUsers(users) {
  try {
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (e) {
    // ignore
  }
}

export async function addUser(username, password) {
  const users = await getUsers();
  const existing = users.find((u) => u.username === username);
  if (existing) {
    return { ok: false, error: 'Username already exists' };
  }
  const newUser = { username, password };
  const updated = [...users, newUser];
  await saveUsers(updated);
  return { ok: true, user: newUser };
}

export async function findUser(username, password) {
  const users = await getUsers();
  return users.find(
    (u) => u.username === username && u.password === password
  );
}