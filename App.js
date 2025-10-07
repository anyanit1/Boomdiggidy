import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import AppLoading from 'expo-app-loading';

import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignupScreen';
import HomepageScreen from './screens/HomepageScreen';
import IconButton from './components/ui/IconButton';
import { Colors } from './constants/styles';

import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthContextProvider, { AuthContext } from './store/auth-context';
import LoyaltyContextProvider from './store/loyalty-context';
import { useContext, useEffect, useState } from 'react';



const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary1 },
        headerTintColor: 'black',
        contentStyle: { backgroundColor: Colors.primary1 }
      }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignUpScreen} />
    </Stack.Navigator>
  )
}

function AuthenticatedStack() {
  const authCtx = useContext(AuthContext);

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary1 },
        headerTintColor: 'black',
        contentStyle: { backgroundColor: Colors.primary1 }
      }}>
      <Stack.Screen
        name="Homepage"
        component={HomepageScreen}
        options={{
          headerRight: ({ tintColor }) => (
            <IconButton
              icon="exit"
              color={tintColor}
              size={24}
              onPress={authCtx.logout}
            />
          )
        }} />
    </Stack.Navigator>
  )
}

function Navigation() {
  const authCtx = useContext(AuthContext);
  return (
    <NavigationContainer>
      {!authCtx.isAuthenticated && <AuthStack />}
      {authCtx.isAuthenticated && <AuthenticatedStack />}
    </NavigationContainer>
  )
}


function Root() {
  const [isTryingLogin, setIsTryingLogin] = useState(true);
  const authCtx = useContext(AuthContext);

  useEffect(() => {
    async function fetchToken() {
      const storedToken = await AsyncStorage.getItem('token');
      const storedUserId = await AsyncStorage.getItem('userId');

      if (storedToken) {
        authCtx.authenticate(storedToken);
        authCtx.getUserId(storedUserId)
      }

      setIsTryingLogin(false);
    }

    fetchToken();
  }, []);

  if (isTryingLogin) {
    return <AppLoading />
  }

  return <Navigation />
}

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <AuthContextProvider>
        <LoyaltyContextProvider>
          <Root />
        </LoyaltyContextProvider>
      </AuthContextProvider>
    </>
  );
}



