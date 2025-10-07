import axios from "axios";
import { API_KEY } from "../security/api";

const API = API_KEY;

const BACKEND_URL = 'https://boomdiggidy-7f9bd-default-rtdb.firebaseio.com'

async function authenticate(mode, email, password) {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:${mode}?key=${API}`;

    const response = await axios.post(url,
        {
            email: email,
            password: password,
            returnSecureToken: true
        });

    const userToken = response.data.idToken;
    const userId = response.data.localId;

    const token = { userToken, userId };

    return token;
}

export async function getUserDetails(token, userId) {
    const response = await axios.get(BACKEND_URL + `/users/${userId}.json?auth=` + token);
    
    return response;
}

export function addUserDetails(token, userId, firstName, lastName, email) {
    axios.put(BACKEND_URL + `/users/${userId}.json?auth=` + token, {
        firstName: firstName,
        lastName: lastName,
        email: email,
        student: true,
        stamps: 0,
        freeClasses: 0
    });
}

export function createUser(email, password) {
    return authenticate('signUp', email, password);
}

export function login(email, password) {
    return authenticate('signInWithPassword', email, password);
}