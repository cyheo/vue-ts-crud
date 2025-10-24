import axios from 'axios'

export interface Post {
  id?: number
  title: string
  body: string
  userId?: number
}

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
})

export const getPosts = () => api.get<Post[]>('/posts')
export const getPost = (id: number) => api.get<Post>(`/posts/${id}`)
export const createPost = (data: Post) => api.post<Post>('/posts', data)
export const updatePost = (id: number, data: Post) => api.put<Post>(`/posts/${id}`, data)
export const deletePost = (id: number) => api.delete(`/posts/${id}`)
