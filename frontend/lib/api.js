const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

export async function fetchFromAPI(endpoint, options = {}) {
    try {
        const token = localStorage.getItem('token');
        console.log('Using token:', token); // Log token for debugging

        if (!API_URL) {
            console.error('API_URL is not defined. Please check your environment variables.');
            throw new Error('API_URL is not defined.');
        }

        console.log(`Making request to: ${API_URL}/${endpoint}`);

        const res = await fetch(`${API_URL}/${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                ...options.headers,
            },
            ...options,
        });

        if (!res.ok) {
            const errorText = await res.text();
            let errorData;
            try {
                errorData = JSON.parse(errorText);
            } catch (e) {
                errorData = { message: errorText };
            }

            // Handle express-validator errors array
            let errorMessage = errorData.message;
            if (!errorMessage && errorData.errors && Array.isArray(errorData.errors)) {
                errorMessage = errorData.errors.map(err => err.msg).join(', ');
            }

            // Log error only if the status code is not in the ignoreErrors list
            // Log error only if the status code is not in the ignoreErrors list
            if (!options.ignoreErrors || !options.ignoreErrors.includes(res.status)) {
                console.error(`API Error (${res.status}):`, errorData);
            }

            const error = new Error(errorMessage || `Request failed with status ${res.status}`);
            error.status = res.status;
            throw error;
        }

        const data = await res.json();
        console.log(`API Success [${endpoint}]:`, data);
        return data;
    } catch (error) {
        // Only log if the status is not in ignoreErrors (if available on the error object)
        if (!options.ignoreErrors || !options.ignoreErrors.includes(error.status)) {
            console.error('Network or API Error:', error);
        }

        return {
            success: false,
            message: error.message === 'Failed to fetch'
                ? 'Cannot connect to server. Please ensure the backend is running on 5001.'
                : error.message,
            error: true,
            status: error.status
        };
    }
}
