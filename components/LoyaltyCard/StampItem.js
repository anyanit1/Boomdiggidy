import { View, Text } from "react-native";

function StampItem({ id, email, firstName, lastName, stamps, freeClasses, student }){
    return(
        <View>
            <Text>You have {stamps} amount of stamps!</Text>
            <Text>You have {freeClasses} amount of free classes!</Text>
        </View>
    );
}

export default StampItem;