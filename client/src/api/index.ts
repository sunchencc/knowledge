import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

export interface Category {
  id: number
  name: string
  slug: string
  icon: string | null
  sortOrder: number
  description: string | null
  parentId: number | null
  children?: Category[]
  _count?: { questions: number }
  parent?: Category | null
}

export interface Question {
  id: number
  categoryId: number
  title: string
  answer: string
  difficulty: string
  sortOrder: number
  category?: { id: number; name: string; slug: string }
}

export interface PaginatedResponse<T> {
  questions: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export async function fetchCategories(): Promise<Category[]> {
  const { data } = await api.get('/categories')
  return data
}

export async function fetchQuestions(params: {
  category?: string
  page?: number
  pageSize?: number
}): Promise<PaginatedResponse<Question>> {
  const { data } = await api.get('/questions', { params })
  return data
}

export async function createQuestion(data: {
  categoryId: number
  title: string
  answer: string
  difficulty?: string
}): Promise<Question> {
  const { data: result } = await api.post('/questions', data)
  return result
}

export async function searchQuestions(params: {
  q: string
  page?: number
  pageSize?: number
}): Promise<PaginatedResponse<Question>> {
  const { data } = await api.get('/questions/search', { params })
  return data
}
