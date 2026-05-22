'use client';

import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { products as seedProducts } from '@/data/products';
import type { ProductCategory } from '@/types/product';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatPrice } from '@/lib/utils';

interface AdminProduct {
  id: string;
  nameEn: string;
  nameTamil: string;
  category: ProductCategory;
  price: number;
  stock: number;
}

const categories: ProductCategory[] = ['masala', 'health-mix', 'flour', 'soup-mix', 'natural-products'];

function createEmptyProduct(): AdminProduct {
  return {
    id: `admin-${Date.now()}`,
    nameEn: '',
    nameTamil: '',
    category: 'masala',
    price: 0,
    stock: 0,
  };
}

export function AdminProductManager() {
  const initialProducts = useMemo<AdminProduct[]>(
    () => seedProducts.slice(0, 8).map((product) => ({
      id: product.id,
      nameEn: product.nameEn,
      nameTamil: product.nameTamil,
      category: product.category,
      price: product.price,
      stock: product.stock,
    })),
    [],
  );
  const [items, setItems] = useState(initialProducts);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AdminProduct>(() => createEmptyProduct());

  function resetForm() {
    setEditingId(null);
    setForm(createEmptyProduct());
  }

  function saveProduct() {
    if (!form.nameEn.trim() || form.price <= 0) {
      toast.error('Enter product name and valid price');
      return;
    }

    setItems((current) => (
      editingId
        ? current.map((item) => (item.id === editingId ? form : item))
        : [{ ...form, id: `admin-${Date.now()}` }, ...current]
    ));
    toast.success(editingId ? 'Product updated' : 'Product added');
    resetForm();
  }

  function editProduct(product: AdminProduct) {
    setEditingId(product.id);
    setForm(product);
  }

  function removeProduct(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    toast.success('Product removed');
  }

  return (
    <div className="grid gap-6">
      <div className="rounded-lg bg-neutral-beige p-5">
        <h2 className="font-heading text-2xl text-primary">{editingId ? 'Edit Product' : 'Add Product'}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Input label="English name" value={form.nameEn} onChange={(event) => setForm({ ...form, nameEn: event.target.value })} />
          <Input label="Tamil name" value={form.nameTamil} onChange={(event) => setForm({ ...form, nameTamil: event.target.value })} />
          <label className="grid gap-1 text-sm font-semibold text-primary">
            Category
            <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value as ProductCategory })} className="h-11 rounded-md border border-spice-bronze/40 bg-neutral-beige px-3">
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </label>
          <Input label="Price" type="number" value={form.price || ''} onChange={(event) => setForm({ ...form, price: Number(event.target.value) })} />
          <Input label="Stock" type="number" value={form.stock || ''} onChange={(event) => setForm({ ...form, stock: Number(event.target.value) })} />
          <div className="flex items-end gap-2">
            <Button type="button" onClick={saveProduct}>{editingId ? 'Update Product' : 'Add Product'}</Button>
            {editingId ? <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button> : null}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto rounded-lg bg-neutral-beige p-5">
        <table className="w-full text-left text-sm">
          <thead className="text-primary">
            <tr><th className="pb-3">Product</th><th className="pb-3">Category</th><th className="pb-3">Rate</th><th className="pb-3">Stock</th><th className="pb-3">Actions</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-neutral-beige">
                <td className="py-3"><strong>{item.nameEn}</strong><p className="text-neutral-brown">{item.nameTamil}</p></td>
                <td className="py-3">{item.category}</td>
                <td className="py-3">{formatPrice(item.price)}</td>
                <td className="py-3">{item.stock}</td>
                <td className="py-3"><div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => editProduct(item)}>Edit</Button><Button size="sm" variant="danger" onClick={() => removeProduct(item.id)}>Delete</Button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
