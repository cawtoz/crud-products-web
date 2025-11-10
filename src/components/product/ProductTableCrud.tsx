import { useState, useEffect } from 'react';
import type { Product } from '../../types/Product';
import { productService } from '../../services/productService';
import { TableCrud } from '../ui/table/TableCrud';
import type { Column } from '../ui/table/Table';
import { ProductForm } from './ProductForm';

export const ProductTableCrud = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (err) {
      console.error('Error al cargar productos:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id: number) => {
    await productService.deleteProduct(id);
    await loadProducts();
  };

  const columns: Column<Product>[] = [
    {
      header: 'Nombre',
      accessor: 'name',
      width: '30%',
    },
    {
      header: 'Descripción',
      accessor: 'description',
      width: '45%',
    },
    {
      header: 'Precio',
      accessor: (product) => `$${Number(product.price).toFixed(2)}`,
      width: '25%',
      align: 'right',
    },
  ];

  return (
    <TableCrud
      title="Lista de Productos"
      columns={columns}
      data={products}
      keyExtractor={(product) => product.id}
      onDelete={handleDelete}
      isLoading={isLoading}
      emptyMessage="No hay productos disponibles. Agrega tu primer producto usando el botón 'Agregar Producto'."
      renderForm={(props) => (
        <ProductForm
          onSuccess={() => {
            props.onSuccess();
            loadProducts();
          }}
          onCancel={() => props.onClose()}
        />
      )}
      addButtonText="Agregar Producto"
      modalTitle="Agregar Nuevo Producto"
      confirmDeleteTitle="Eliminar Producto"
      confirmDeleteMessage="¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer."
    />
  );
};
