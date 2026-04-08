import { useEffect, useState } from 'react';
import { getClientes, deleteCliente } from '../api/clientes';

function ClientesList({ onEdit }) {
  const [clientes, setClientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  async function cargarClientes() {
    try {
      setCargando(true);
      setError(null);
      const data = await getClientes();
      setClientes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarClientes();
  }, []);

  async function handleDelete(id) {
    if (!confirm('Seguro que deseas eliminar este cliente?')) return;

    try {
      await deleteCliente(id);
      await cargarClientes();
    } catch (err) {
      alert('Error al eliminar: ' + err.message);
    }
  }

  if (cargando) return <p className="feedback">Cargando clientes...</p>;
  if (error) return <p className="feedback feedback--error">Error: {error}</p>;

  return (
    <section className="panel-card">
      <h2>Lista de clientes</h2>
      {clientes.length === 0 ? (
        <p className="feedback">No hay clientes registrados.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Id</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Telefono</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.id}</td>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.correo}</td>
                  <td>{cliente.telefono}</td>
                  <td className="table-actions">
                    <button onClick={() => onEdit(cliente)} className="button-secondary">Editar</button>
                    <button onClick={() => handleDelete(cliente.id)} className="button-danger">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button onClick={cargarClientes} className="button-secondary">Recargar</button>
    </section>
  );
}

export default ClientesList;
