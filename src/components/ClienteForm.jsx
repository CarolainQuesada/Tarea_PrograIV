import { useEffect, useState } from 'react';
import { createCliente, updateCliente } from '../api/clientes';

const clienteInicial = {
  nombre: '',
  correo: '',
  telefono: '',
};

function ClienteForm({ clienteSeleccionado, onSuccess, onCancel }) {
  const [form, setForm] = useState(clienteInicial);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (clienteSeleccionado) {
      setForm({
        nombre: clienteSeleccionado.nombre ?? '',
        correo: clienteSeleccionado.correo ?? '',
        telefono: clienteSeleccionado.telefono ?? '',
      });
    } else {
      setForm(clienteInicial);
    }
  }, [clienteSeleccionado]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setGuardando(true);
    setError(null);

    try {
      if (clienteSeleccionado?.id) {
        await updateCliente(clienteSeleccionado.id, form);
      } else {
        await createCliente(form);
      }
      onSuccess();
      setForm(clienteInicial);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="panel-card">
      <h2>{clienteSeleccionado ? 'Editar cliente' : 'Nuevo cliente'}</h2>

      {error && <p className="feedback feedback--error">Error: {error}</p>}

      <form onSubmit={handleSubmit} className="data-form">
        <div className="field">
          <label htmlFor="cliente-nombre">Nombre</label>
          <input id="cliente-nombre" name="nombre" value={form.nombre} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="cliente-correo">Correo</label>
          <input
            id="cliente-correo"
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="cliente-telefono">Telefono</label>
          <input
            id="cliente-telefono"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={guardando} className="button-primary">
            {guardando ? 'Guardando...' : clienteSeleccionado ? 'Actualizar' : 'Crear'}
          </button>

          {clienteSeleccionado && (
            <button type="button" onClick={onCancel} className="button-secondary">
              Cancelar edicion
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ClienteForm;
