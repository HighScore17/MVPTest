import Image from 'next/image';
import Link from 'next/link';
import { Product } from '../lib/api';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className='product-card'>
      <Image src={product.image} width={200} height={200} alt={product.title} />
      <h3>{product.title}</h3>
      <span>${product.price}</span>
    </Link>
  );
}