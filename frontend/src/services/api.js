class ApiService {
	constructor() {
		this.baseURL = 'http://localhost:8000';
		this.token = 'Z2FtZXNfdG9rZW4=';
	}

	async request(endpoint, options = {}) {
		const url = `${this.baseURL}/${endpoint}`;

		const config = {
			method: 'GET',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Basic ${this.token}`,
				...options.headers,
			},
			...options,
		};

		try {
			const response = await fetch(url, config);

			if (!response.ok) {
				const errorData = await response.json().catch(() => ({}));
				throw new Error(
					errorData.message || `HTTP error! status: ${response.status}`
				);
			}

			return await response.json();
		} catch (error) {
			console.error('API request failed:', error);
			throw error;
		}
	}

	async getAllGames(sortBy = 'id', order = 'ASC') {
		const queryParams = new URLSearchParams();
		if (sortBy) queryParams.append('sort', sortBy);
		if (order) queryParams.append('order', order);

		const endpoint = `games${
			queryParams.toString() ? '?' + queryParams.toString() : ''
		}`;
		return await this.request(endpoint);
	}

	async getGameBySlug(slug) {
		if (!slug) {
			throw new Error('Slug is required');
		}
		return await this.request(`game/${encodeURIComponent(slug)}`);
	}

	async getGamesSortedByRating(order = 'DESC') {
		return await this.getAllGames('rating', order);
	}
}

const apiService = new ApiService();

export default apiService;
