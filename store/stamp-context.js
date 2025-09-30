import AsyncStorage from "@react-native-async-storage/async-storage";

import { createContext, useState } from "react";

export const StampContext = createContext({
    userDetails: [],
});

function StampContextProvider({ children }) {
    const [user, setUser] = useState();

    function getUser(userDetails) {
        setUser(userDetails);
        AsyncStorage.setItem('userDetails', userDetails);
    }

    const value = {
        userDetails: user,
        getUser: getUser
    }

    return <StampContext.Provider value={value}>{children}</StampContext.Provider>
}

export default StampContextProvider;