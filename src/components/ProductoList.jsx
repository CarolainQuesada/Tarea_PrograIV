import { useEffect, useState } from "react";
import { getProductos, deleteProducto } from "../api/productos";

function ProductoList({ onEdit }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  async function cargarProductos() {
    try {
      setCargando(true);
      setError(null);
      const data = await getProductos();
      setProductos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  async function handleDelete(id) {
    if (!confirm("Seguro que deseas eliminar este producto?")) return;
    try {
      await deleteProducto(id);
      await cargarProductos();
    } catch (err) {
      alert("Error al eliminar: " + err.message);
    }
  }

  if (cargando) return <p className="feedback">Cargando productos...</p>;
  if (error) return <p className="feedback feedback--error">Error: {error}</p>;

  return (
    <section className="panel-card">
      <h2>Lista de productos</h2>
      {productos.length === 0 ? (
        <p className="feedback">No hay productos registrados.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Id</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.precio}</td>
                  <td className="table-actions">
                    <button onClick={() => onEdit(p)} className="button-secondary">Editar</button>
                    <button onClick={() => handleDelete(p.id)} className="button-danger">Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button onClick={cargarProductos} className="button-secondary">Recargar</button>
    </section>
  );
}

export default ProductoList;
