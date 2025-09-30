import AsyncStorage from "@react-native-async-storage/async-storage";

import { createContext, useState } from "react";

export const AuthContext = createContext({
    token: '',
    userId: '',
    isAuthenticated: false,
    authenticate: () => {},
    getUserId: () => {},
    logout: () => {}
});

function AuthContextProvider({ children }) {
    const [authToken, setAuthToken] = useState();
    const [userId, setUserId] = useState();

    function authenticate(token) {
        setAuthToken(token);
        AsyncStorage.setItem('token', token);
    }

    function getUserId(userId) {
        setUserId(userId);  
        AsyncStorage.setItem('userId', userId);
    }

    function logout() {
        setAuthToken(null);
        setUserId(null);
        AsyncStorage.removeItem('token');
        AsyncStorage.removeItem('userId');
    }

    const value = {
        token: authToken,
        userId: userId,
        isAuthenticated: !!authToken,
        authenticate: authenticate,
        getUserId: getUserId,
        logout: logout
    }


    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContextProvider;