import type {Boulder} from "../api/boulder";

const API_BASE_URL = 'http://localhost:3000';

export class BoulderService {
    static async fetchBoulders(): Promise<Boulder[]> {
        try {

            const response = await fetch(`${API_BASE_URL}/boulders`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const boulders: Boulder[] = await response.json();
            return boulders

        } catch (error) {
            console.error('Error fetching boulders:', error);
            throw error;
        }
    }
}