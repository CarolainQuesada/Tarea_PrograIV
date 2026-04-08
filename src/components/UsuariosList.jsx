import { useEffect, useState } from "react";
import { getUsuarios, deleteUsuario } from "../api/usuarios";

function UsuariosList({ onEdit }) {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  async function cargarUsuarios() {
    try {
      setCargando(true);
      setError(null);
      const data = await getUsuarios();
      setUsuarios(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarUsuarios();
  }, []);

  async function handleDelete(id) {
    if (!confirm("Seguro que deseas eliminar este usuario?")) return;
    try {
      await deleteUsuario(id);
      await cargarUsuarios();
    } catch (err) {
      alert("Error al eliminar: " + err.message);
    }
  }

  if (cargando) return <p className="feedback">Cargando usuarios...</p>;
  if (error) return <p className="feedback feedback--error">Error: {error}</p>;

  return (
    <section className="panel-card">
      <h2>Lista de usuarios</h2>
      {usuarios.length === 0 ? (
        <p className="feedback">No hay usuarios registrados.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Id</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nombre}</td>
                  <td>{u.correo}</td>
                  <td className="table-actions">
                    <button onClick={() => onEdit(u)} className="button-secondary">Editar</button>
                    <button onClick={() => handleDelete(u.id)} className="button-danger">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button onClick={cargarUsuarios} className="button-secondary">Recargar</button>
    </section>
  );
}

export default UsuariosList;
