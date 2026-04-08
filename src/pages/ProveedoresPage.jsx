import { useState } from 'react';
import ProveedoresList from '../components/ProveedoresList';
import ProveedorForm from '../components/ProveedorForm';

function ProveedoresPage() {
  const [proveedorSeleccionado, setProveedorSeleccionado] = useState(null);
  const [recargarLista, setRecargarLista] = useState(0);

  function handleEdit(proveedor) {
    setProveedorSeleccionado(proveedor);
  }

  function handleSuccess() {
    setProveedorSeleccionado(null);
    setRecargarLista((prev) => prev + 1);
  }

  function handleCancel() {
    setProveedorSeleccionado(null);
  }

  return (
    <section className="module-page">
      <div className="page-heading">
        <p className="eyebrow">Gestion</p>
        <h2>Modulo de proveedores</h2>
      </div>

      <ProveedorForm
        proveedorSeleccionado={proveedorSeleccionado}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />

      <ProveedoresList key={recargarLista} onEdit={handleEdit} />
    </section>
  );
}

export default ProveedoresPage;
