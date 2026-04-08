import { useState } from "react";
import ClientesList from "../components/ClientesList";
import ClienteForm from "../components/ClienteForm";

function ClientesPage() {
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [recargarLista, setRecargarLista] = useState(0);

  function handleEdit(cliente) {
    setClienteSeleccionado(cliente);
  }

  function handleSuccess() {
    setClienteSeleccionado(null);
    setRecargarLista((prev) => prev + 1);
  }

  function handleCancel() {
    setClienteSeleccionado(null);
  }

  return (
    <section className="module-page">
      <div className="page-heading">
        <p className="eyebrow">Gestion</p>
        <h2>Modulo de clientes</h2>
      </div>

      <ClienteForm
        clienteSeleccionado={clienteSeleccionado}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />

      <ClientesList key={recargarLista} onEdit={handleEdit} />
    </section>
  );
}

export default ClientesPage;
