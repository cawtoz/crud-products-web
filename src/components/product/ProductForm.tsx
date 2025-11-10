import { useState } from 'react';
import type { CreateProductDTO } from '../../types/Product';
import { productService } from '../../services/productService';
import { Form } from '../ui/form/Form';
import { Input } from '../ui/input/Input';
import { Textarea } from '../ui/textarea/Textarea';

interface ProductFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const ProductForm = ({ onSuccess, onCancel }: ProductFormProps) => {
  const [formData, setFormData] = useState<CreateProductDTO>({
    name: '',
    description: '',
    price: 0,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }));
    
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'El nombre del producto es requerido';
    }

    if (!formData.description.trim()) {
      errors.description = 'La descripción del producto es requerida';
    }

    if (!formData.price || formData.price <= 0) {
      errors.price = 'El precio debe ser mayor a 0';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const productData: CreateProductDTO = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: formData.price,
      };

      await productService.createProduct(productData);
      onSuccess();
    } catch (err: any) {
      if (err.fieldErrors) {
        setFieldErrors(err.fieldErrors);
      } else {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form 
      onSubmit={handleSubmit}
      onCancel={onCancel}
      isSubmitting={isSubmitting}
      error={error}
    >
      <Input
        label="Nombre del Producto"
        name="name"
        value={formData.name}
        onChange={handleChange}
        disabled={isSubmitting}
        placeholder="Ej: Laptop HP"
        error={fieldErrors.name}
        required
      />
      <Textarea
        label="Descripción"
        name="description"
        value={formData.description}
        onChange={handleChange}
        disabled={isSubmitting}
        placeholder="Descripción del producto"
        rows={3}
        error={fieldErrors.description}
        required
      />
      <Input
        label="Precio"
        type="number"
        name="price"
        value={formData.price || ''}
        onChange={handleChange}
        disabled={isSubmitting}
        min="0"
        step="0.01"
        placeholder="0.00"
        error={fieldErrors.price}
        required
      />
    </Form>
  );
};
