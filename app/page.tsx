import { getProducts } from '@/lib/api';
import ProductList from '@/components/ProductList';

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="products-page">
      <h2>All Products</h2>
      <ProductList products={products} />
    </div>
  );
}