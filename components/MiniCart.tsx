'use client';
import { useCart } from '@/lib/cart';
import Image from 'next/image';
import { useState } from 'react';

export default function MiniCart() {
  const { items, totalItems, totalPrice, removeItem } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className='mini-cart-container'
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className='mini-cart' aria-live='polite'>
        <span>🛒 {totalItems} items</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
      
      {isOpen && items.length > 0 && (
        <div className='cart-dropdown'>
          <h3>Cart Items</h3>
          <ul className='cart-items-list'>
            {items.map(item => (
              <li key={item.id}>
                <Image src={item.image} width={50} height={50} alt={item.title} />
                <div className='cart-item-info'>
                  <p>{item.title}</p>
                  <p>Qty: {item.quantity} × ${item.price}</p>
                </div>
                <button 
                  onClick={() => removeItem(item.id)}
                  className='remove-btn'
                  aria-label={`Remove ${item.title} from cart`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <div className='cart-total'>
            <strong>Total: ${totalPrice.toFixed(2)}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
