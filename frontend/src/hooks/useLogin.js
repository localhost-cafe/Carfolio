import { useState } from 'react';
import { authAPI } from "../services/api";

export const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const login = async (credentials) => {
        setLoading(true);
        setError('');

        try {
            const data = await authAPI.login(credentials);

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            return data;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { login, loading, error};
}