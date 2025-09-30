import { useContext, useState } from "react";
import { Alert } from "react-native";

import AuthContent from "../components/Auth/AuthContent";
import LoadingOverlay from "../components/ui/LoadingOverlay";
import { createUser, addUserDetails } from "../util/auth";
import { AuthContext } from "../store/auth-context";

function SignupScreen() {
    const [isAuthentication, setIsAuthenticating] = useState(false);

    const authCtx = useContext(AuthContext);

    async function signupHandler({ firstName, lastName, email, password }) {
        setIsAuthenticating(true);
        try {
            const token = await createUser(email, password);

            const userToken = token.userToken;
            const userId = token.userId;

            addUserDetails(userToken, userId, firstName, lastName, email);
            authCtx.authenticate(userToken);
            authCtx.getUserId(userId);
        } catch (error) {
            Alert.alert(
                'Authentication failed',
                'Could not create user, please check your input and try again later!'
            );
            setIsAuthenticating(false);
        }

    }

    if (isAuthentication) {
        return <LoadingOverlay message="Creating user..." />
    }

    return <AuthContent onAuthenticate={signupHandler} />;
}

export default SignupScreen;
