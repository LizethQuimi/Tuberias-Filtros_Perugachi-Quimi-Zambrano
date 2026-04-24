class LibroList extends HTMLElement {
    connectedCallback() {
        this.editingId = null;
        this.innerHTML = `
            <h2>Lista de Libros</h2>
            <ul id="listaLibros"></ul>
        `;
        window.libroListInstance = this;
        this.cargarLibros();
    }

    async cargarLibros() {
        const res = await fetch('/api/libros');
        const data = await res.json();

        // Cache global para editar por id de forma segura
        window.librosData = Array.isArray(data) ? data : [];

        this.renderLista();
    }

    renderLista() {
        const lista = this.querySelector('#listaLibros');
        lista.innerHTML = "";

        window.librosData.forEach(libro => {
            const li = document.createElement('li');
            const isEditing = Number(this.editingId) === Number(libro.id);

            if (isEditing) {
                li.innerHTML = `
                    <div class="libro-detalle" style="width:100%">
                        <div><b>Editando libro ID:</b> ${libro.id}</div>
                        <div>
                            <input id="edit_titulo_${libro.id}" value="${libro.titulo || ''}" placeholder="Título">
                            <input id="edit_isbn_${libro.id}" value="${libro.isbn || ''}" placeholder="ISBN">
                            <input id="edit_anio_${libro.id}" value="${libro.anio_publicacion ?? ''}" placeholder="Año publicación">
                            <input id="edit_edicion_${libro.id}" value="${libro.edicion || ''}" placeholder="Edición">
                            <input id="edit_autor_${libro.id}" value="${libro.autor_id ?? ''}" placeholder="Autor ID">
                        </div>
                        <div>
                            <button class="btn-guardar" onclick="guardarEdicionLibro(${libro.id})">Guardar cambios</button>
                            <button class="btn-editar" onclick="cancelarEdicionLibro()">Cancelar</button>
                        </div>
                    </div>
                `;
            } else {
                li.innerHTML = `
                    <div class="libro-detalle">
                        <div><b>ID:</b> ${libro.id}</div>
                        <div><b>Título:</b> ${libro.titulo || ''}</div>
                        <div><b>ISBN:</b> ${libro.isbn || 'Sin ISBN'}</div>
                        <div><b>Año publicación:</b> ${libro.anio_publicacion ?? 'Sin año'}</div>
                        <div><b>Edición:</b> ${libro.edicion || 'Sin edición'}</div>
                        <div><b>Autor ID:</b> ${libro.autor_id ?? 'Sin autor'}</div>
                        <div><b>Autor:</b> ${(libro.nombre || '')} ${(libro.apellido || '')}</div>
                    </div>

                    <div>
                        <button class="btn-editar" onclick="editarLibro(${libro.id})">Editar</button>
                        <button class="btn-eliminar" onclick="eliminarLibro(${libro.id})">Eliminar</button>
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
            const libroActualizado = {
                titulo: this.querySelector(`#edit_titulo_${id}`)?.value || '',
                isbn: this.querySelector(`#edit_isbn_${id}`)?.value || '',
                anio_publicacion: this.querySelector(`#edit_anio_${id}`)?.value || null,
                edicion: this.querySelector(`#edit_edicion_${id}`)?.value || '',
                autor_id: this.querySelector(`#edit_autor_${id}`)?.value || null
            };

            const response = await fetch(`/api/libros/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(libroActualizado)
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'No se pudo actualizar el libro');
            }

            notify({ type: 'success', message: 'Libro actualizado correctamente' });
            this.editingId = null;
            await this.cargarLibros();
        } catch (error) {
            notify({ type: 'error', message: error.message || 'Ocurrio un error al actualizar el libro' });
        }
    }
}

customElements.define('libro-list', LibroList);

// ELIMINAR
async function eliminarLibro(id) {
    try {
        const response = await fetch(`/api/libros/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.error || 'No se pudo eliminar el libro');
        }

        notify({ type: 'success', message: 'Libro eliminado correctamente' });
        if (window.libroListInstance) {
            await window.libroListInstance.cargarLibros();
        }
    } catch (error) {
        notify({ type: 'error', message: error.message || 'Ocurrio un error al eliminar el libro' });
    }
}

// EDITAR
function editarLibro(id) {
    if (window.libroListInstance) {
        window.libroListInstance.startEditar(id);
    }
}

function cancelarEdicionLibro() {
    if (window.libroListInstance) {
        window.libroListInstance.cancelarEdicion();
    }
}

async function guardarEdicionLibro(id) {
    if (window.libroListInstance) {
        await window.libroListInstance.guardarEdicion(id);
    }
}