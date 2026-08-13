import { useState } from "react";
import { authAPI } from "../services/api";

export const useRegister = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const register = async(userData) => {
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const data = await authAPI.register(userData);
            setSuccess(data.message);
            return data;
        } catch(err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {register, loading, error, success};
}