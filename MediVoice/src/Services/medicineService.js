import axios from "axios";

const API_URL = "https://medivoice-smart-medicine-reminder.onrender.com";


// GET USER MEDICINES
export const getMedicines = async (userId) => {

    const response = await axios.get(
        `${API_URL}/medicines?userId=${userId}`
    );

    return response.data;

};


// ADD MEDICINE
export const addMedicine = async (medicine) => {

    const response = await axios.post(
        `${API_URL}/medicines`,
        medicine
    );

    return response.data;

};


// UPDATE MEDICINE
export const updateMedicine = async (id, data) => {

    const response = await axios.patch(
        `${API_URL}/medicines/${id}`,
        data
    );

    return response.data;

};


// DELETE MEDICINE
export const deleteMedicine = async (id) => {

    const response = await axios.delete(
        `${API_URL}/medicines/${id}`
    );

    return response.data;

};


// GET USER HISTORY
export const getHistory = async (userId) => {

    const response = await axios.get(
        `${API_URL}/history?userId=${userId}`
    );

    return response.data;

};


// SAVE HISTORY
export const saveHistory = async (record) => {

    const response = await axios.post(
        `${API_URL}/history`,
        record
    );

    return response.data;

};


// UPDATE HISTORY
export const updateHistory = async (id, data) => {

    const response = await axios.patch(
        `${API_URL}/history/${id}`,
        data
    );

    return response.data;

};