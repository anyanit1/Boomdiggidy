// import axios from 'axios';
import { useContext, useEffect, useState } from 'react';

import { StyleSheet, Text, View } from "react-native";
import LoadingOverlay from '../components/ui/LoadingOverlay';
import ErrorOverlay from '../components/ui/ErrorOverlay';
import { AuthContext } from '../store/auth-context';
import { StampContext } from '../store/stamp-context';
import { getUserDetails } from "../util/auth";
import StampContent from '../components/Stamps/StampContent';

function HomepageScreen() {
    const [isFetching, setIsFetching] = useState(true);
    const [error, setError] = useState();

    const authCtx = useContext(AuthContext);
    const token = authCtx.token;
    const userId = authCtx.userId;

    const stampsCtx = useContext(StampContext);

    useEffect(() => {
        async function userDetails() {
            setIsFetching(true);
            try {
                const userDetails = await getUserDetails(token, userId);
                console.log(JSON.stringify(userDetails));
               // stampsCtx.getUser(userDetails);
            } catch (error) {
                setError('Could not fetch user details!')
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

    const user = StampContext.userDetails;

    return (
        <View style={StyleSheet.rootContainer}>
            <Text style={StyleSheet.title}>Homepage</Text>
            <Text>Your User ID is: {userId}</Text>
            <StampContent user={user} />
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
    }
})