import { useState } from 'react';
import UsuariosList from '../components/UsuariosList';
import UsuarioForm from '../components/UsuarioForm';

function UsuariosPage() {
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [recargarLista, setRecargarLista] = useState(0);

  function handleEdit(usuario) {
    setUsuarioSeleccionado(usuario);
  }

  function handleSuccess() {
    setUsuarioSeleccionado(null);
    setRecargarLista((prev) => prev + 1);
  }

  function handleCancel() {
    setUsuarioSeleccionado(null);
  }

  return (
    <section className="module-page">
      <div className="page-heading">
        <p className="eyebrow">Gestion</p>
        <h2>Modulo de usuarios</h2>
      </div>

      <UsuarioForm
        usuarioSeleccionado={usuarioSeleccionado}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />

      <UsuariosList key={recargarLista} onEdit={handleEdit} />
    </section>
  );
}

export default UsuariosPage;
