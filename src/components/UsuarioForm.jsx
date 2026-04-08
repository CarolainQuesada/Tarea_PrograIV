import { useEffect, useState } from "react";
import { createUsuario, updateUsuario } from "../api/usuarios";

const usuarioInicial = {
  nombre: "",
  correo: "",
};

function UsuarioForm({ usuarioSeleccionado, onSuccess, onCancel }) {
  const [form, setForm] = useState(usuarioInicial);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (usuarioSeleccionado) {
      setForm({
        nombre: usuarioSeleccionado.nombre ?? "",
        correo: usuarioSeleccionado.correo ?? "",
      });
    } else {
      setForm(usuarioInicial);
    }
  }, [usuarioSeleccionado]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setGuardando(true);
    setError(null);
    try {
      if (usuarioSeleccionado?.id) {
        await updateUsuario(usuarioSeleccionado.id, form);
      } else {
        await createUsuario(form);
      }
      onSuccess();
      setForm(usuarioInicial);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="panel-card">
      <h2>{usuarioSeleccionado ? "Editar usuario" : "Nuevo usuario"}</h2>
      {error && <p className="feedback feedback--error">Error: {error}</p>}
      <form onSubmit={handleSubmit} className="data-form">
        <div className="field">
          <label htmlFor="usuario-nombre">Nombre</label>
          <input id="usuario-nombre" name="nombre" value={form.nombre} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="usuario-correo">Correo</label>
          <input
            id="usuario-correo"
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-actions">
          <button type="submit" disabled={guardando} className="button-primary">
            {guardando ? "Guardando..." : usuarioSeleccionado ? "Actualizar" : "Crear"}
          </button>
          {usuarioSeleccionado && (
            <button type="button" onClick={onCancel} className="button-secondary">
              Cancelar edicion
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default UsuarioForm;
