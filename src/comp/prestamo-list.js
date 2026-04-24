class PrestamoList extends HTMLElement {
    connectedCallback() {
        this.editingId = null;
        this.innerHTML = `
            <h2>Lista de Préstamos</h2>
            <ul id="listaPrestamos"></ul>
        `;
        window.prestamoListInstance = this;
        this.cargarPrestamos();
    }

    async cargarPrestamos() {
        const res = await fetch('/api/prestamos');
        const data = await res.json();

        window.prestamosData = Array.isArray(data) ? data : [];

        this.renderLista();
    }

    renderLista() {
        const lista = this.querySelector('#listaPrestamos');
        lista.innerHTML = '';

        window.prestamosData.forEach(prestamo => {
            const li = document.createElement('li');
            const isEditing = Number(this.editingId) === Number(prestamo.id);

            if (isEditing) {
                li.innerHTML = `
                    <div class="prestamo-detalle" style="width:100%">
                        <div><b>Editando préstamo ID:</b> ${prestamo.id}</div>
                        <div>
                            <input id="edit_pusuario_${prestamo.id}" value="${prestamo.usuario_id ?? ''}" placeholder="Usuario ID">
                            <input id="edit_plibro_${prestamo.id}" value="${prestamo.libro_id ?? ''}" placeholder="Libro ID">
                            <input id="edit_pfecha_${prestamo.id}" type="date" value="${prestamo.fecha_prestamo ? String(prestamo.fecha_prestamo).slice(0, 10) : ''}">
                            <input id="edit_pprev_${prestamo.id}" type="date" value="${prestamo.fecha_devolucion_prevista ? String(prestamo.fecha_devolucion_prevista).slice(0, 10) : ''}">
                            <input id="edit_preal_${prestamo.id}" type="date" value="${prestamo.fecha_devolucion_real ? String(prestamo.fecha_devolucion_real).slice(0, 10) : ''}">
                        </div>
                        <div>
                            <button class="btn-guardar" onclick="guardarEdicionPrestamo(${prestamo.id})">Guardar cambios</button>
                            <button class="btn-editar" onclick="cancelarEdicionPrestamo()">Cancelar</button>
                        </div>
                    </div>
                `;
            } else {
                li.innerHTML = `
                    <div class="prestamo-detalle">
                        <div><b>ID:</b> ${prestamo.id}</div>
                        <div><b>Usuario ID:</b> ${prestamo.usuario_id ?? ''}</div>
                        <div><b>Usuario:</b> ${(prestamo.usuario_nombre || '')} ${(prestamo.usuario_apellido || '')}</div>
                        <div><b>Libro ID:</b> ${prestamo.libro_id ?? ''}</div>
                        <div><b>Libro:</b> ${prestamo.libro_titulo || ''}</div>
                        <div><b>Fecha préstamo:</b> ${prestamo.fecha_prestamo ? String(prestamo.fecha_prestamo).slice(0, 10) : 'Sin fecha'}</div>
                        <div><b>Devolución prevista:</b> ${prestamo.fecha_devolucion_prevista ? String(prestamo.fecha_devolucion_prevista).slice(0, 10) : 'Sin fecha'}</div>
                        <div><b>Devolución real:</b> ${prestamo.fecha_devolucion_real ? String(prestamo.fecha_devolucion_real).slice(0, 10) : 'Pendiente'}</div>
                    </div>

                    <div>
                        <button class="btn-editar" onclick="editarPrestamo(${prestamo.id})">Editar</button>
                        <button class="btn-eliminar" onclick="eliminarPrestamo(${prestamo.id})">Eliminar</button>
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
            const prestamoActualizado = {
                usuario_id: this.querySelector(`#edit_pusuario_${id}`)?.value || null,
                libro_id: this.querySelector(`#edit_plibro_${id}`)?.value || null,
                fecha_prestamo: this.querySelector(`#edit_pfecha_${id}`)?.value || null,
                fecha_devolucion_prevista: this.querySelector(`#edit_pprev_${id}`)?.value || null,
                fecha_devolucion_real: this.querySelector(`#edit_preal_${id}`)?.value || null
            };

            const response = await fetch(`/api/prestamos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(prestamoActualizado)
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'No se pudo actualizar el prestamo');
            }

            notify({ type: 'success', message: 'Prestamo actualizado correctamente' });
            this.editingId = null;
            await this.cargarPrestamos();
        } catch (error) {
            notify({ type: 'error', message: error.message || 'Ocurrio un error al actualizar el prestamo' });
        }
    }
}

customElements.define('prestamo-list', PrestamoList);

async function eliminarPrestamo(id) {
    try {
        const response = await fetch(`/api/prestamos/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.error || 'No se pudo eliminar el prestamo');
        }

        notify({ type: 'success', message: 'Prestamo eliminado correctamente' });
        if (window.prestamoListInstance) {
            await window.prestamoListInstance.cargarPrestamos();
        }
    } catch (error) {
        notify({ type: 'error', message: error.message || 'Ocurrio un error al eliminar el prestamo' });
    }
}

function editarPrestamo(id) {
    if (window.prestamoListInstance) {
        window.prestamoListInstance.startEditar(id);
    }
}

function cancelarEdicionPrestamo() {
    if (window.prestamoListInstance) {
        window.prestamoListInstance.cancelarEdicion();
    }
}

async function guardarEdicionPrestamo(id) {
    if (window.prestamoListInstance) {
        await window.prestamoListInstance.guardarEdicion(id);
    }
}