import { useEffect, useState } from 'react';
import { createProveedor, updateProveedor } from '../api/proveedores';

const proveedorInicial = {
  nombre: '',
  empresa: '',
  telefono: '',
};

function ProveedorForm({ proveedorSeleccionado, onSuccess, onCancel }) {
  const [form, setForm] = useState(proveedorInicial);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (proveedorSeleccionado) {
      setForm({
        nombre: proveedorSeleccionado.nombre ?? '',
        empresa: proveedorSeleccionado.empresa ?? '',
        telefono: proveedorSeleccionado.telefono ?? '',
      });
    } else {
      setForm(proveedorInicial);
    }
  }, [proveedorSeleccionado]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setGuardando(true);
    setError(null);

    try {
      if (proveedorSeleccionado?.id) {
        await updateProveedor(proveedorSeleccionado.id, form);
      } else {
        await createProveedor(form);
      }
      onSuccess();
      setForm(proveedorInicial);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="panel-card">
      <h2>{proveedorSeleccionado ? 'Editar proveedor' : 'Nuevo proveedor'}</h2>

      {error && <p className="feedback feedback--error">Error: {error}</p>}

      <form onSubmit={handleSubmit} className="data-form">
        <div className="field">
          <label htmlFor="proveedor-nombre">Nombre</label>
          <input id="proveedor-nombre" name="nombre" value={form.nombre} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="proveedor-empresa">Empresa</label>
          <input
            id="proveedor-empresa"
            name="empresa"
            value={form.empresa}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="proveedor-telefono">Telefono</label>
          <input
            id="proveedor-telefono"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={guardando} className="button-primary">
            {guardando ? 'Guardando...' : proveedorSeleccionado ? 'Actualizar' : 'Crear'}
          </button>

          {proveedorSeleccionado && (
            <button type="button" onClick={onCancel} className="button-secondary">
              Cancelar edicion
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ProveedorForm;
