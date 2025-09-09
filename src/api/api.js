

import axios from 'axios';
const API_URL = 'http://localhost:8000/api';

export const registerUser = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/signup_user/`, userData, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error registering user:', error);

        // If server returns an error response, use error.response.data
        if (error.response && error.response.data) {
            throw new Error(error.response.data.message || 'Registration failed');
        } else {
            throw new Error('Network error');
        }
    }
};

export const loginUser = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/login/`, userData, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error registering user:', error);

        // If server returns an error response, use error.response.data
        if (error.response && error.response.data) {
            throw new Error(error.response.data.message || 'Login failed');
        } else {
            throw new Error('Network error');
        }
    }
};

export const loginOutUser = async () => {
    try {
        const response = await axios.post(`${API_URL}/logout_user/`);
        return response.data;
    } catch (error) {
        console.error('Error logging out user:', error);

        // If server returns an error response, use error.response.data
        if (error.response && error.response.data) {
            throw new Error(error.response.data.message || 'Login failed');
        } else {
            throw new Error('Network error');
        }
    }
};

export const sendEmail = async (emailData) => {
    try {
        const response = await axios.post(`${API_URL}/send_email/`, emailData, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error sending mail:', error);
        // If server returns an error response, use error.response.data
        if (error.response && error.response.data) {
            throw new Error(error.response.data.message || 'Sending mail failed');
        } else {
            throw new Error('Network error');
        }
    }
};  
export const resetPassword = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/reset_password/`, userData, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error sending mail:', error);
        // If server returns an error response, use error.response.data
        if (error.response && error.response.data) {
            throw new Error(error.response.data.message || 'Sending mail failed');
        } else {
            throw new Error('Network error');
        }
    }
};  