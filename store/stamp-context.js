import { createContext, useReducer } from "react";

export const StampContext = createContext({
    userStamps: [],
    updateStamp: (id, {email, firstName, lastName, stamps:{freeClass, stamps}, student}) => {}
});

function stampReducer(state, action) {
    switch (action.type) {
        case 'UPDATE':
            const updatableStampIndex = state.findIndex(
                (stamp) => stamp.id === action.payload.id
            );
            const updatableStamp = state(updatableStampIndex);
            const updatedItem = { ...updatableStamp, ...action.payload.data };
            const updatedStamps = [...state];
            updatedStamps[updatableStampIndex] = updatedItem;
            return updatedStamps;
            default:
                return state;
    }
}

function StampContextProvider({children}){
    const [stampsState, dispatch] = useReducer(stampReducer, []);

    function updateStamp(id, stampData){
        dispatch({ type: 'UPDATE', payload: {id: id, data: stampData } });
    }

    const value = {
        stamps: stampsState,
        updateStamp: updateStamp
    };

    return <StampContext.Provider value={value}>{children}</StampContext.Provider>
}


export default StampContextProvider;