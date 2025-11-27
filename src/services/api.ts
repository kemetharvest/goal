import type { Match, MatchDetails, News } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const api = {
  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`)
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }
    return response.json()
  },
}

export const matchesApi = {
  getMatches: (day: 'yesterday' | 'today' | 'tomorrow') =>
    api.get<{ matches: Match[] }>(`/api/matches?day=${day}`),
  
  getMatchDetails: (id: number) =>
    api.get<{ match: MatchDetails }>(`/api/matches/${id}`),
}

export const newsApi = {
  getNews: () =>
    api.get<{ news: News[] }>('/api/news'),
  
  getNewsDetails: (id: number) =>
    api.get<{ news: News }>(`/api/news/${id}`),
}

// SSE Helper
export function createSSEConnection(url: string, onMessage: (data: any) => void) {
  const eventSource = new EventSource(url)
  
  eventSource.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data)
      onMessage(data)
    } catch (error) {
      console.error('Error parsing SSE data:', error)
    }
  }
  
  eventSource.onerror = (error) => {
    console.error('SSE Error:', error)
    eventSource.close()
  }
  
  return () => eventSource.close()
}

