class LibroForm extends HTMLElement {

    connectedCallback() {
        this.innerHTML = `
            <h2>Crear Libro</h2>

            <input id="id" type="hidden">

            <div class="campo-formulario">
                <label for="titulo">Título</label>
                <input id="titulo" placeholder="Título">
            </div>

            <div class="campo-formulario">
                <label for="isbn">ISBN</label>
                <input id="isbn" placeholder="ISBN">
            </div>

            <div class="campo-formulario">
                <label for="anio">Año de publicación</label>
                <input id="anio" placeholder="Año">
            </div>

            <div class="campo-formulario">
                <label for="edicion">Edición</label>
                <input id="edicion" placeholder="Edición">
            </div>

            <div class="campo-formulario">
                <label for="autor_id">Autor ID</label>
                <input id="autor_id" placeholder="Autor ID">
            </div>

            <button class="btn-guardar" id="btnGuardar">Guardar</button>
        `;

        this.querySelector('#btnGuardar')
            .addEventListener('click', () => this.guardarLibro());
    }

    async guardarLibro() {
        try {
            const id = document.querySelector('#id').value;

            const titulo = document.querySelector('#titulo').value.trim();
            const isbn = document.querySelector('#isbn').value.trim();
            const anio_publicacion = document.querySelector('#anio').value.trim();
            const edicion = document.querySelector('#edicion').value.trim();
            const autor_id = document.querySelector('#autor_id').value.trim();

            const faltantes = [];
            if (!titulo) faltantes.push('título');
            if (!isbn) faltantes.push('ISBN');
            if (!anio_publicacion) faltantes.push('año de publicación');
            if (!edicion) faltantes.push('edición');
            if (!autor_id) faltantes.push('autor ID');

            if (faltantes.length) {
                notify({
                    type: 'error',
                    message: 'Te falta completar: ' + faltantes.join(', ')
                });
                return;
            }

            const anio = Number(anio_publicacion);
            const ed = Number(edicion);
            const autor = Number(autor_id);
            const añoActual = new Date().getFullYear();

            if (isbn.length !== 13 || !/^\d{13}$/.test(isbn)) {
                notify({
                    type: 'error',
                    message: 'El ISBN debe tener 13 dígitos sin guiones'
                });
                return;
            }

            if (!Number.isInteger(anio) || anio < 1000 || anio > añoActual) {
                notify({
                    type: 'error',
                    message: 'El año de publicación debe estar entre 1000 y ' + añoActual
                });
                return;
            }

            if (!Number.isInteger(ed) || ed < 1) {
                notify({
                    type: 'error',
                    message: 'La edición debe ser un número entero positivo'
                });
                return;
            }

            if (!Number.isInteger(autor) || autor < 1) {
                notify({
                    type: 'error',
                    message: 'El autor ID debe ser un número entero positivo'
                });
                return;
            }

            const libro = {
                titulo,
                isbn,
                anio_publicacion: anio,
                edicion: ed,
                autor_id: autor
            };

            const response = await fetch(id ? `/api/libros/${id}` : '/api/libros', {
                method: id ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(libro)
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'No se pudo guardar el libro');
            }

            notify({
                type: 'success',
                message: id ? 'Libro actualizado correctamente' : 'Libro guardado correctamente'
            });
            location.reload();
        } catch (error) {
            notify({
                type: 'error',
                message: error.message || 'Ocurrio un error al guardar el libro'
            });
        }
    }
}

customElements.define('libro-form', LibroForm);