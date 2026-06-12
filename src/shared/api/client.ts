import { BASE_URL } from '@shared/config';
import axios from 'axios';

export const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});
