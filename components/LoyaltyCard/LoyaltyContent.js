import { StyleSheet, View, Text, FlatList } from "react-native";
import { Colors } from "../../constants/styles";

import StampItem from "./StampItem";

function renderStamp(stampData) {
    return (
        <StampItem {...stampData.item} />
    )
}

function LoyaltyContent({ userLoyaltyCard }) {
    return (
        <View style={styles.loyaltyContent}>
            <Text>You have # of stamps available</Text>
            <FlatList 
                data={userLoyaltyCard}
                renderItem={renderStamp}
                keyExtractor={(stamp) => stamp.id}
            />

        </View>
    );
}

export default LoyaltyContent;

const styles = StyleSheet.create({
    loyaltyContent: {
        marginTop: 64,
            marginHorizontal: 32,
            padding: 16,
            borderRadius: 10,
            backgroundColor: Colors.primary1,
            elevation: 5,
            shadowColor: 'black',
            shadowOffset: { width: 1, height: 1 },
            shadowOpacity: 1,
            shadowRadius: 5,
    }
});