export type Product = {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
}
const API = 'https://fakestoreapi.com/products';

export async function getProducts(): Promise<Product[]> {
    const res = await fetch(API, {next: {revalidate: 30}});
    if (!res.ok) {
        throw new Error('Failed to fetch products');
    }
    return res.json();
}

export async function getProduct(id: string): Promise<Product> {
    const res = await fetch(`${API}/${id}`, {next: {revalidate: 30}});
    if (!res.ok) {
        throw new Error(`Failed to fetch product ${id}`);
    }
    return res.json();
}
