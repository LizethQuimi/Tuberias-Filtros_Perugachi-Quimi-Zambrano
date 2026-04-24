class UsuarioList extends HTMLElement {
    connectedCallback() {
        this.editingId = null;
        this.innerHTML = `
            <h2>Lista de Usuarios</h2>
            <ul id="listaUsuarios"></ul>
        `;
        window.usuarioListInstance = this;
        this.cargarUsuarios();
    }

    async cargarUsuarios() {
        const res = await fetch('/api/usuarios');
        const data = await res.json();

        window.usuariosData = Array.isArray(data) ? data : [];

        this.renderLista();
    }

    renderLista() {
        const lista = this.querySelector('#listaUsuarios');
        lista.innerHTML = '';

        window.usuariosData.forEach(usuario => {
            const li = document.createElement('li');
            const isEditing = Number(this.editingId) === Number(usuario.id);

            if (isEditing) {
                li.innerHTML = `
                    <div class="usuario-detalle" style="width:100%">
                        <div><b>Editando usuario ID:</b> ${usuario.id}</div>
                        <div>
                            <input id="edit_unombre_${usuario.id}" value="${usuario.nombre || ''}" placeholder="Nombre">
                            <input id="edit_uapellido_${usuario.id}" value="${usuario.apellido || ''}" placeholder="Apellido">
                            <input id="edit_ucorreo_${usuario.id}" value="${usuario.correo || ''}" placeholder="Correo">
                            <input id="edit_utipo_${usuario.id}" value="${usuario.tipo_usuario || ''}" placeholder="Tipo de usuario">
                        </div>
                        <div>
                            <button class="btn-guardar" onclick="guardarEdicionUsuario(${usuario.id})">Guardar cambios</button>
                            <button class="btn-editar" onclick="cancelarEdicionUsuario()">Cancelar</button>
                        </div>
                    </div>
                `;
            } else {
                li.innerHTML = `
                    <div class="usuario-detalle">
                        <div><b>ID:</b> ${usuario.id}</div>
                        <div><b>Nombre:</b> ${usuario.nombre || ''}</div>
                        <div><b>Apellido:</b> ${usuario.apellido || ''}</div>
                        <div><b>Correo:</b> ${usuario.correo || 'Sin correo'}</div>
                        <div><b>Tipo:</b> ${usuario.tipo_usuario || 'Sin tipo'}</div>
                    </div>

                    <div>
                        <button class="btn-editar" onclick="editarUsuario(${usuario.id})">Editar</button>
                        <button class="btn-eliminar" onclick="eliminarUsuario(${usuario.id})">Eliminar</button>
                    </div>
                `;
            }

            lista.appendChild(li);
        });
    }

    startEditar(id) {
        this.editingId = Number(id);
        this.renderLista();
    }

    cancelarEdicion() {
        this.editingId = null;
        this.renderLista();
    }

    async guardarEdicion(id) {
        try {
            const usuarioActualizado = {
                nombre: this.querySelector(`#edit_unombre_${id}`)?.value || '',
                apellido: this.querySelector(`#edit_uapellido_${id}`)?.value || '',
                correo: this.querySelector(`#edit_ucorreo_${id}`)?.value || '',
                tipo_usuario: this.querySelector(`#edit_utipo_${id}`)?.value || ''
            };

            const response = await fetch(`/api/usuarios/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(usuarioActualizado)
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'No se pudo actualizar el usuario');
            }

            notify({ type: 'success', message: 'Usuario actualizado correctamente' });
            this.editingId = null;
            await this.cargarUsuarios();
        } catch (error) {
            notify({ type: 'error', message: error.message || 'Ocurrio un error al actualizar el usuario' });
        }
    }
}

customElements.define('usuario-list', UsuarioList);

async function eliminarUsuario(id) {
    try {
        const response = await fetch(`/api/usuarios/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.error || 'No se pudo eliminar el usuario');
        }

        notify({ type: 'success', message: 'Usuario eliminado correctamente' });
        if (window.usuarioListInstance) {
            await window.usuarioListInstance.cargarUsuarios();
        }
    } catch (error) {
        notify({ type: 'error', message: error.message || 'Ocurrio un error al eliminar el usuario' });
    }
}

function editarUsuario(id) {
    if (window.usuarioListInstance) {
        window.usuarioListInstance.startEditar(id);
    }
}

function cancelarEdicionUsuario() {
    if (window.usuarioListInstance) {
        window.usuarioListInstance.cancelarEdicion();
    }
}

async function guardarEdicionUsuario(id) {
    if (window.usuarioListInstance) {
        await window.usuarioListInstance.guardarEdicion(id);
    }
}