import { StyleSheet, View, Text } from "react-native";
import { Colors } from "../../constants/styles";

function StampContent({ user }) {
    return (
        <View style={styles.stampContent}>
            <Text>You have # of stamps available</Text>
        </View>
    );
}

export default StampContent;

const styles = StyleSheet.create({
    stampContent: {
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