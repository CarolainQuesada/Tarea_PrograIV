import { useEffect, useState } from 'react';
import { getProveedores, deleteProveedor } from '../api/proveedores';

function ProveedoresList({ onEdit }) {
  const [proveedores, setProveedores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  async function cargarProveedores() {
    try {
      setCargando(true);
      setError(null);
      const data = await getProveedores();
      setProveedores(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarProveedores();
  }, []);

  async function handleDelete(id) {
    if (!confirm('Seguro que deseas eliminar este proveedor?')) return;

    try {
      await deleteProveedor(id);
      await cargarProveedores();
    } catch (err) {
      alert('Error al eliminar: ' + err.message);
    }
  }

  if (cargando) return <p className="feedback">Cargando proveedores...</p>;
  if (error) return <p className="feedback feedback--error">Error: {error}</p>;

  return (
    <section className="panel-card">
      <h2>Lista de proveedores</h2>
      {proveedores.length === 0 ? (
        <p className="feedback">No hay proveedores registrados.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Id</th>
                <th>Nombre</th>
                <th>Empresa</th>
                <th>Telefono</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {proveedores.map((proveedor) => (
                <tr key={proveedor.id}>
                  <td>{proveedor.id}</td>
                  <td>{proveedor.nombre}</td>
                  <td>{proveedor.empresa}</td>
                  <td>{proveedor.telefono}</td>
                  <td className="table-actions">
                    <button onClick={() => onEdit(proveedor)} className="button-secondary">Editar</button>
                    <button onClick={() => handleDelete(proveedor.id)} className="button-danger">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button onClick={cargarProveedores} className="button-secondary">Recargar</button>
    </section>
  );
}

export default ProveedoresList;
