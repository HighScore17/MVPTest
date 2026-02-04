'use client';
import { useCart } from '@/lib/cart';
import { Product } from '@/lib/api';

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <button onClick={() => addItem(product)} className='add-to-cart'>
      Add to Cart
    </button>
  );
}
