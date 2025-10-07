import { createContext, useReducer } from "react";

export const LoyaltyContext = createContext({
    userLoyaltyCard: [],
    setLoyalty: (userLoyaltyCard) => { },
    updateLoyalty: (id, { email, firstName, lastName, student, stamps, freeClasses }) => { }
});

function loyaltyReducer(state, action) {
    switch (action.type) {
        case 'SET':
            return action.payload;
        case 'UPDATE':
            const updatableLoyaltyIndex = state.findIndex(
                (loyalty) => loyalty.id === action.payload.id
            );
            const updatableLoyalty = state(updatableLoyaltyIndex);
            const updatedCard = { ...updatableLoyalty, ...action.payload.data };
            const updatedLoyalty = [...state];
            updatedLoyalty[updatableLoyaltyIndex] = updatedCard;
            return updatedLoyalty;
        default:
            return state;
    }
}

function LoyaltyContextProvider({ children }) {
    const [loyaltyState, dispatch] = useReducer(loyaltyReducer, []);

    function setLoyalty(userLoyaltyCard) {
        dispatch({ type: 'SET', payload: userLoyaltyCard });
    }

    function updateLoyalty(id, loyaltyData) {
        dispatch({ type: 'UPDATE', payload: { id: id, data: loyaltyData } });
    }

    const value = {
        userLoyaltyCard: loyaltyState,
        setLoyalty: setLoyalty,
        updateLoyalty: updateLoyalty,
    };

    return (
        <LoyaltyContext.Provider
            value={value}
        >
            {children}
        </LoyaltyContext.Provider>
    );
}


export default LoyaltyContextProvider;