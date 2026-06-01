import axios from 'axios';

const LIMIT = 10;

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
  stock: number;
  brand?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const api = axios.create({
  baseURL: 'https://dummyjson.com/products',
  timeout: 10000,
});

export const fetchProducts = async (page: number): Promise<ProductsResponse> => {
  const skip = (page - 1) * LIMIT;
  const { data } = await api.get<ProductsResponse>(`?limit=${LIMIT}&skip=${skip}`);
  return data;
};

export const searchProducts = async (
  query: string,
  page: number,
): Promise<ProductsResponse> => {
  const skip = (page - 1) * LIMIT;
  const { data } = await api.get<ProductsResponse>(
    `/search?limit=${LIMIT}&skip=${skip}&q=${encodeURIComponent(query)}`,
  );
  return data;
};

export const ITEMS_PER_PAGE = LIMIT;
