class PrestamoForm extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <h2>Crear Préstamo</h2>

            <input id="prestamo_id_hidden" type="hidden">

            <div class="campo-formulario">
                <label for="prestamo_usuario_id">Usuario ID</label>
                <input id="prestamo_usuario_id" placeholder="Usuario ID">
            </div>

            <div class="campo-formulario">
                <label for="prestamo_libro_id">Libro ID</label>
                <input id="prestamo_libro_id" placeholder="Libro ID">
            </div>

            <div class="campo-formulario">
                <label for="prestamo_fecha_prestamo">Fecha de préstamo</label>
                <input id="prestamo_fecha_prestamo" type="date">
            </div>

            <div class="campo-formulario">
                <label for="prestamo_fecha_prevista">Fecha de devolución prevista</label>
                <input id="prestamo_fecha_prevista" type="date">
            </div>

            <div class="campo-formulario">
                <label for="prestamo_fecha_real">Fecha de devolución real</label>
                <input id="prestamo_fecha_real" type="date">
            </div>

            <button class="btn-guardar" id="btnGuardarPrestamo">Guardar Préstamo</button>
        `;

        this.querySelector('#btnGuardarPrestamo')
            .addEventListener('click', () => this.guardarPrestamo());
    }

    async guardarPrestamo() {
        try {
            const id = document.querySelector('#prestamo_id_hidden').value;

            const usuario_id = document.querySelector('#prestamo_usuario_id').value.trim();
            const libro_id = document.querySelector('#prestamo_libro_id').value.trim();
            const fecha_prestamo = document.querySelector('#prestamo_fecha_prestamo').value;
            const fecha_devolucion_prevista = document.querySelector('#prestamo_fecha_prevista').value;
            const fecha_devolucion_real = document.querySelector('#prestamo_fecha_real').value || null;

            const faltantes = [];
            if (!usuario_id) faltantes.push('usuario_id');
            if (!libro_id) faltantes.push('libro_id');
            if (!fecha_prestamo) faltantes.push('fecha de préstamo');
            if (!fecha_devolucion_prevista) faltantes.push('fecha de devolución prevista');

            if (faltantes.length) {
                notify({
                    type: 'error',
                    message: 'Te falta completar: ' + faltantes.join(', ')
                });
                return;
            }

            const usuario = Number(usuario_id);
            const libro = Number(libro_id);
            const fechaPrestamo = new Date(fecha_prestamo);
            const fechaPrevista = new Date(fecha_devolucion_prevista);

            if (!Number.isInteger(usuario) || usuario < 1) {
                notify({
                    type: 'error',
                    message: 'El usuario ID debe ser un número entero positivo'
                });
                return;
            }

            if (!Number.isInteger(libro) || libro < 1) {
                notify({
                    type: 'error',
                    message: 'El libro ID debe ser un número entero positivo'
                });
                return;
            }

            if (Number.isNaN(fechaPrestamo.getTime())) {
                notify({
                    type: 'error',
                    message: 'La fecha de préstamo no es válida'
                });
                return;
            }

            if (Number.isNaN(fechaPrevista.getTime())) {
                notify({
                    type: 'error',
                    message: 'La fecha de devolución prevista no es válida'
                });
                return;
            }

            if (fechaPrevista <= fechaPrestamo) {
                notify({
                    type: 'error',
                    message: 'La fecha de devolución prevista debe ser posterior a la fecha de préstamo'
                });
                return;
            }

            if (fecha_devolucion_real) {
                const fechaReal = new Date(fecha_devolucion_real);
                if (Number.isNaN(fechaReal.getTime())) {
                    notify({
                        type: 'error',
                        message: 'La fecha de devolución real no es válida'
                    });
                    return;
                }

                if (fechaReal < fechaPrestamo) {
                    notify({
                        type: 'error',
                        message: 'La fecha de devolución real debe ser posterior o igual a la fecha de préstamo'
                    });
                    return;
                }
            }

            const prestamo = {
                usuario_id: usuario,
                libro_id: libro,
                fecha_prestamo,
                fecha_devolucion_prevista,
                fecha_devolucion_real
            };

            const response = await fetch(id ? `/api/prestamos/${id}` : '/api/prestamos', {
                method: id ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(prestamo)
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'No se pudo guardar el prestamo');
            }

            notify({
                type: 'success',
                message: id ? 'Prestamo actualizado correctamente' : 'Prestamo guardado correctamente'
            });
            location.reload();
        } catch (error) {
            notify({
                type: 'error',
                message: error.message || 'Ocurrio un error al guardar el prestamo'
            });
        }
    }
}

customElements.define('prestamo-form', PrestamoForm);