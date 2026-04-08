import { useState } from 'react';
import ProductoList from '../components/ProductoList';
import ProductoForm from '../components/ProductoForm';

function ProductosPage() {
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [recargarLista, setRecargarLista] = useState(0);

  function handleEdit(producto) {
    setProductoSeleccionado(producto);
  }

  function handleSuccess() {
    setProductoSeleccionado(null);
    setRecargarLista((prev) => prev + 1);
  }

  function handleCancel() {
    setProductoSeleccionado(null);
  }

  return (
    <section className="module-page">
      <div className="page-heading">
        <p className="eyebrow">Gestion</p>
        <h2>Modulo de productos</h2>
      </div>

      <ProductoForm
        productoSeleccionado={productoSeleccionado}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />

      <ProductoList key={recargarLista} onEdit={handleEdit} />
    </section>
  );
}

export default ProductosPage;
