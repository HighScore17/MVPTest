import { getProduct } from '@/lib/api';
import { generateProductJsonLd } from '@/lib/seo';
import AddToCartButton from '@/components/AddToCartButton';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  return {
    title: product.title,
    description: product.description,
    alternates: {
      canonical: `${baseUrl}/products/${id}`
    }
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const jsonLd = generateProductJsonLd(product, `${baseUrl}/products/${id}`);

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label='Breadcrumb'>
        <Link href='/'>Home</Link> / <Link href='/'>Products</Link> / {product.title}
      </nav>
      <article>
        <Image src={product.image} width={400} height={400} alt={product.title} />
        <h1>{product.title}</h1>
        <p className="price">${product.price}</p>
        <p>{product.description}</p>
        <AddToCartButton product={product} />
      </article>
    </>
  );
}
