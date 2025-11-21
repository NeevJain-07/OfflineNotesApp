import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EditNote from '../screens/EditNote';
import NotesList from '../screens/NotesList';

const Stack = createNativeStackNavigator();

export default function NotesStack({ currentUser, onLogout }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="NotesList" options={{ title: 'My Notes' }}>
        {(props) => (
          <NotesList
            {...props}
            currentUser={currentUser}
            onLogout={onLogout}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="EditNote" options={{ title: 'Edit Note' }}>
        {(props) => (
          <EditNote
            {...props}
            currentUser={currentUser}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}