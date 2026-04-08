import { useEffect, useState } from "react";
import { createProducto, updateProducto } from "../api/productos";

const productoInicial = {
  nombre: "",
  precio: "",
};

function ProductoForm({ productoSeleccionado, onSuccess, onCancel }) {
  const [form, setForm] = useState(productoInicial);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (productoSeleccionado) {
      setForm({
        nombre: productoSeleccionado.nombre ?? "",
        precio: productoSeleccionado.precio ?? "",
      });
    } else {
      setForm(productoInicial);
    }
  }, [productoSeleccionado]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setGuardando(true);
    setError(null);
    try {
      if (productoSeleccionado?.id) {
        await updateProducto(productoSeleccionado.id, form);
      } else {
        await createProducto(form);
      }
      onSuccess();
      setForm(productoInicial);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="panel-card">
      <h2>{productoSeleccionado ? "Editar producto" : "Nuevo producto"}</h2>
      {error && <p className="feedback feedback--error">Error: {error}</p>}

      <form onSubmit={handleSubmit} className="data-form">
        <div className="field">
          <label htmlFor="producto-nombre">Nombre</label>
          <input id="producto-nombre" name="nombre" value={form.nombre} onChange={handleChange} required />
        </div>

        <div className="field">
          <label htmlFor="producto-precio">Precio</label>
          <input
            id="producto-precio"
            type="number"
            name="precio"
            value={form.precio}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={guardando} className="button-primary">
            {guardando ? "Guardando..." : productoSeleccionado ? "Actualizar" : "Crear"}
          </button>

          {productoSeleccionado && (
            <button type="button" onClick={onCancel} className="button-secondary">
              Cancelar edicion
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ProductoForm;
