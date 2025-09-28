import axios from 'axios';
import { Task } from './types';

const BASE_URL = 'http://localhost:8080/tasks';

export const getTasks = () => axios.get<Task[]>(BASE_URL);
export const getTaskById = (id: string) => axios.get<Task>(`${BASE_URL}?id=${id}`);
export const createOrUpdateTask = (task: Task) => axios.put(BASE_URL, task);
export const deleteTask = (id: string) => axios.delete(`${BASE_URL}/${id}`);
export const searchTasks = (name: string) => axios.get<Task[]>(`${BASE_URL}/search?name=${name}`);
export const runTask = (id: string) => axios.put(`${BASE_URL}/${id}/execute`);

