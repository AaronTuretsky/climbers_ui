const API_BASE_URL = 'https://api.example.com/boulders';

export const fetchBoulders = async () => {
    try {

        const response await fetch(`${API_BASE_URL}/boulders`);
        if (!response.ok) {
            throw new Error ('Unexpected response received: ' + response.statusText);
        }
        const data = await response.json();
        return data;

    }   catch (error) {
        console.error('Error fetching boulders:', error);
        throw error;
    }
}