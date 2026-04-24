class AutorList extends HTMLElement {
    connectedCallback() {
        this.editingId = null;
        this.innerHTML = `
            <h2>Lista de Autores</h2>
            <ul id="listaAutores"></ul>
        `;
        window.autorListInstance = this;
        this.cargarAutores();
    }

    async cargarAutores() {
        const res = await fetch('/api/autores');
        const data = await res.json();

        // Cache global para poder editar por id sin problemas de comillas
        window.autoresData = Array.isArray(data) ? data : [];

        this.renderLista();
    }

    renderLista() {
        const lista = this.querySelector('#listaAutores');
        lista.innerHTML = "";

        window.autoresData.forEach(autor => {
            const li = document.createElement('li');
            const isEditing = Number(this.editingId) === Number(autor.id);

            if (isEditing) {
                li.innerHTML = `
                    <div class="autor-detalle" style="width:100%">
                        <div><b>Editando autor ID:</b> ${autor.id}</div>
                        <div>
                            <input id="edit_nombre_${autor.id}" value="${autor.nombre || ''}" placeholder="Nombre">
                            <input id="edit_apellido_${autor.id}" value="${autor.apellido || ''}" placeholder="Apellido">
                            <input id="edit_fecha_${autor.id}" type="date" value="${autor.fecha_nacimiento ? String(autor.fecha_nacimiento).slice(0, 10) : ''}">
                            <input id="edit_nacionalidad_${autor.id}" value="${autor.nacionalidad || ''}" placeholder="Nacionalidad">
                            <input id="edit_correo_${autor.id}" value="${autor.correo_electronico || ''}" placeholder="Correo electrónico">
                        </div>
                        <div>
                            <button class="btn-guardar" onclick="guardarEdicionAutor(${autor.id})">Guardar cambios</button>
                            <button class="btn-editar" onclick="cancelarEdicionAutor()">Cancelar</button>
                        </div>
                    </div>
                `;
            } else {
                li.innerHTML = `
                    <div class="autor-detalle">
                        <div><b>ID:</b> ${autor.id}</div>
                        <div><b>Nombre:</b> ${autor.nombre || ''}</div>
                        <div><b>Apellido:</b> ${autor.apellido || ''}</div>
                        <div><b>Fecha nacimiento:</b> ${autor.fecha_nacimiento ? String(autor.fecha_nacimiento).slice(0, 10) : 'Sin fecha'}</div>
                        <div><b>Nacionalidad:</b> ${autor.nacionalidad || 'Sin nacionalidad'}</div>
                        <div><b>Correo:</b> ${autor.correo_electronico || 'Sin correo'}</div>
                    </div>

                    <div>
                        <button class="btn-editar" onclick="editarAutor(${autor.id})">Editar</button>
                        <button class="btn-eliminar" onclick="eliminarAutor(${autor.id})">Eliminar</button>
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
            const autorActualizado = {
                nombre: this.querySelector(`#edit_nombre_${id}`)?.value || '',
                apellido: this.querySelector(`#edit_apellido_${id}`)?.value || '',
                fecha_nacimiento: this.querySelector(`#edit_fecha_${id}`)?.value || null,
                nacionalidad: this.querySelector(`#edit_nacionalidad_${id}`)?.value || '',
                correo_electronico: this.querySelector(`#edit_correo_${id}`)?.value || ''
            };

            const response = await fetch(`/api/autores/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(autorActualizado)
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'No se pudo actualizar el autor');
            }

            notify({ type: 'success', message: 'Autor actualizado correctamente' });
            this.editingId = null;
            await this.cargarAutores();
        } catch (error) {
            notify({ type: 'error', message: error.message || 'Ocurrio un error al actualizar el autor' });
        }
    }
}

customElements.define('autor-list', AutorList);

// ELIMINAR
async function eliminarAutor(id) {
    try {
        const response = await fetch(`/api/autores/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.error || 'No se pudo eliminar el autor');
        }

        notify({ type: 'success', message: 'Autor eliminado correctamente' });
        if (window.autorListInstance) {
            await window.autorListInstance.cargarAutores();
        }
    } catch (error) {
        notify({ type: 'error', message: error.message || 'Ocurrio un error al eliminar el autor' });
    }
}

// EDITAR
function editarAutor(id) {
    if (window.autorListInstance) {
        window.autorListInstance.startEditar(id);
    }
}

function cancelarEdicionAutor() {
    if (window.autorListInstance) {
        window.autorListInstance.cancelarEdicion();
    }
}

async function guardarEdicionAutor(id) {
    if (window.autorListInstance) {
        await window.autorListInstance.guardarEdicion(id);
    }
}