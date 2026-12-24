import axios from "axios";

const API_URL = "https://medivoice-smart-medicine-reminder.onrender.com/users";

// REGISTER USER
export const registerUser = async (userData) => {

    const response = await axios.get(
        `${API_URL}?email=${encodeURIComponent(userData.email)}`
    );

    if (response.data.length > 0) {
        throw new Error("Email already registered");
    }

    const newUser = {
        name: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
        password: userData.password
    };

    return await axios.post(API_URL, newUser);
};


// LOGIN USER
export const loginUser = async (userData) => {

    const response = await axios.get(
        `${API_URL}?email=${encodeURIComponent(
            userData.email.trim().toLowerCase()
        )}`
    );

    const user = response.data.find(
        (item) => item.password === userData.password
    );

    if (!user) {
        throw new Error("Invalid email or password");
    }

    return {
        id: user.id,
        name: user.name,
        email: user.email
    };
};