import { NavigationContainer } from '@react-navigation/native';
import { useState } from 'react';
import AuthStack from './src/navigation/AuthStack';
import NotesStack from './src/navigation/NotesStack';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <NavigationContainer>
      {currentUser ? (
        <NotesStack
          currentUser={currentUser}
          onLogout={() => setCurrentUser(null)}
        />
      ) : (
        <AuthStack onLogin={setCurrentUser} />
      )}
    </NavigationContainer>
  );
}