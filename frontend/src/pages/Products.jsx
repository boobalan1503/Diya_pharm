import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [wholesale, setWholesale] = useState(false);

  useEffect(() => {
    axios.get('/api/products').then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Product Catalogue</h1>
        <button 
          onClick={() => setWholesale(!wholesale)}
          className={`px-4 py-2 rounded-full transition-colors ${wholesale ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
        >
          {wholesale ? 'Wholesale View' : 'Retail View'}
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} isWholesale={wholesale} />
        ))}
      </div>
    </div>
  );
}