const API_BASE_URL = 'http://localhost:8080';

export class ApiException extends Error {
  status: number;
  
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'ApiException';
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    ...options,
    credentials: 'include', // Include cookies in requests
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  };

  console.log('🚀 API Request:', {
    url,
    method: options?.method || 'GET',
    credentials: config.credentials,
    headers: config.headers
  });

  try {
    const response = await fetch(url, config);
    
    console.log('📥 API Response:', {
      url,
      status: response.status,
      ok: response.ok,
      headers: Object.fromEntries(response.headers.entries())
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'An error occurred' }));
      console.error('❌ API Error:', errorData);
      throw new ApiException(
        errorData.message || `Error: ${response.status}`,
        response.status
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiException) {
      throw error;
    }
    console.error('❌ Network Error:', error);
    throw new ApiException('Network error. Please try again.', 0);
  }
}
