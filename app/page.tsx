'use client';

import { useState } from 'react';
import { Button } from './components/Button';
import { Card, CardContent, CardHeader } from './components/Card';
import { Save } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  quantity: number;
}

export default function PerfilPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  // Adicionar produto
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !quantity) return;

    const newProduct: Product = {
      id: Date.now(),
      name,
      quantity: Number(quantity),
    };

    setProducts((prev) => [...prev, newProduct]);
    setName('');
    setQuantity('');
  };

  // Diminuir quantidade
  const handleDecrease = (id: number) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, quantity: product.quantity > 0 ? product.quantity - 1 : 0 }
          : product
      )
    );
  };

  return (
    <div className="min-h-screen dark:bg-black p-8">
      <Card>
        <CardHeader
          title="Gerenciador de Estoque"
          description="Adicione e gerencie seus produtos."
        />
        <CardContent>
          {/* Formulário */}
          <form onSubmit={handleAddProduct} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-1">Nome do Produto</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 border rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Quantidade</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full p-2 border rounded-md"
              />
            </div>

            <Button type="submit" className="w-full" icon={<Save size={18} />}>
              Adicionar Produto
            </Button>
          </form>

          {/* Lista de Produtos */}
          <div className="space-y-3">
            {products.length === 0 && (
              <p className="text-gray-500">Nenhum produto cadastrado.</p>
            )}

            {products.map((product) => (
              <div
                key={product.id}
                className="flex justify-between items-center border p-3 rounded-md"
              >
                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p
                    className={`text-sm ${
                      product.quantity === 0
                        ? 'text-red-700 font-semibold'
                        : product.quantity < 5
                        ? 'text-red-500 font-semibold'
                        : 'text-gray-500'
                    }`}
                  >
                    Quantidade: {product.quantity}
                  </p>
                  {product.quantity > 0 && product.quantity < 5 && (
                    <p className="text-xs text-red-500">⚠ Estoque baixo!</p>
                  )}
                  {product.quantity === 0 && (
                    <p className="text-xs text-red-700 font-semibold">❌ Produto esgotado</p>
                  )}
                </div>

                {/* Botão diminuir */}
                <Button
                  type="button"
                  onClick={() => handleDecrease(product.id)}
                  disabled={product.quantity === 0}
                >
                  -
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}