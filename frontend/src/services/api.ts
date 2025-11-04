import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface User {
  id: number
  username: string
  email: string
  firstName?: string
  lastName?: string
  phoneNumber?: string
}

export interface Ticket {
  id: number
  title: string
  description: string
  category: string
  price: number
  availableQuantity: number
  totalQuantity: number
  location: string
  eventDate: string
  imageUrl?: string
}

export interface Booking {
  id: number
  userId: number
  ticketId: number
  quantity: number
  totalPrice: number
  status: string
  paymentMethod?: string
  paymentStatus?: string
  ticketTitle?: string
  ticketLocation?: string
  eventDate?: string
}

export const userService = {
  register: async (data: {
    username: string
    email: string
    password: string
    firstName?: string
    lastName?: string
    phoneNumber?: string
  }) => {
    const response = await api.post<User>('/users/register', data)
    return response.data
  },
  
  getUser: async (id: number) => {
    const response = await api.get<User>(`/users/${id}`)
    return response.data
  },
}

export const ticketService = {
  getAll: async (category?: string, search?: string) => {
    const params = new URLSearchParams()
    if (category) params.append('category', category)
    if (search) params.append('search', search)
    const response = await api.get<Ticket[]>('/tickets', { params })
    return response.data
  },
  
  getById: async (id: number) => {
    const response = await api.get<Ticket>(`/tickets/${id}`)
    return response.data
  },
  
  getUpcoming: async () => {
    const response = await api.get<Ticket[]>('/tickets/upcoming')
    return response.data
  },
}

export const bookingService = {
  create: async (data: {
    userId: number
    ticketId: number
    quantity: number
    paymentMethod?: string
  }) => {
    const response = await api.post<Booking>('/bookings', data)
    return response.data
  },
  
  getByUserId: async (userId: number) => {
    const response = await api.get<Booking[]>(`/bookings/user/${userId}`)
    return response.data
  },
  
  cancel: async (id: number) => {
    const response = await api.put<Booking>(`/bookings/${id}/cancel`)
    return response.data
  },
}

export default api

