import { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from "react-native";
import { AuthContext } from '../store/auth-context';
import { LoyaltyContext } from '../store/loyalty-context';
import { getUserDetails } from "../util/auth";

import { useNavigation } from '@react-navigation/native';

import LoyaltyContent from '../components/LoyaltyCard/LoyaltyContent';
import LoadingOverlay from '../components/ui/LoadingOverlay';
import ErrorOverlay from '../components/ui/ErrorOverlay';
import Button from '../components/ui/Button';

function HomepageScreen() {
    const [isFetching, setIsFetching] = useState(true);
    const [error, setError] = useState();

    const authCtx = useContext(AuthContext);
    const token = authCtx.token;
    const userId = authCtx.userId;

    const loyaltyCtx = useContext(LoyaltyContext);

    useEffect(() => {
        async function userDetails() {
            setIsFetching(true);
            try {
                const userDetails = await getUserDetails(token, userId);
                const userCard = [];

                const cardObj = {
                    id: userId,
                    email: userDetails.data.email,
                    firstName: userDetails.data.firstName,
                    lastName: userDetails.data.lastName,
                    student: userDetails.data.student,
                    stamps: userDetails.data.stamps,
                    freeClasses: userDetails.data.freeClasses
                }
                userCard.push(cardObj);
                loyaltyCtx.setLoyalty(userCard);
            } catch (error) {
                setError('Could not fetch user details!');
            }
            setIsFetching(false);
        }
        userDetails();
    }, []);

    if (error && !isFetching) {
        return <ErrorOverlay message={error} />
    }

    if (isFetching) {
        return <LoadingOverlay />
    }

    const loyaltyCard = loyaltyCtx.userLoyaltyCard;
    const navigation = useNavigation();

    return (
        <View style={StyleSheet.rootContainer}>
            <Text style={StyleSheet.title}>Homepage</Text>
            <Text>Your User ID is: {userId}</Text>
            <LoyaltyContent userLoyaltyCard={loyaltyCard} />
            <Button>Scan a new stamp!</Button>
        </View>
    );
}

export default HomepageScreen;

const styles = StyleSheet.create({
    rootContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8
    },
})