class AutorForm extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <h2>Crear Autor</h2>

            <input id="autor_id_hidden" type="hidden">

            <div class="campo-formulario">
                <label for="autor_nombre">Nombre</label>
                <input id="autor_nombre" placeholder="Nombre">
            </div>

            <div class="campo-formulario">
                <label for="autor_apellido">Apellido</label>
                <input id="autor_apellido" placeholder="Apellido">
            </div>

            <div class="campo-formulario">
                <label for="autor_fecha_nacimiento">Fecha de nacimiento</label>
                <input id="autor_fecha_nacimiento" type="date">
            </div>

            <div class="campo-formulario">
                <label for="autor_nacionalidad">Nacionalidad</label>
                <input id="autor_nacionalidad" placeholder="Nacionalidad">
            </div>

            <div class="campo-formulario">
                <label for="autor_correo">Correo electrónico</label>
                <input id="autor_correo" placeholder="Correo electrónico">
            </div>

            <button class="btn-guardar" id="btnGuardarAutor">Guardar Autor</button>
        `;

        this.querySelector('#btnGuardarAutor')
            .addEventListener('click', () => this.guardarAutor());
    }

    async guardarAutor() {
        try {
            const id = document.querySelector('#autor_id_hidden').value;

            const nombre = document.querySelector('#autor_nombre').value.trim();
            const apellido = document.querySelector('#autor_apellido').value.trim();
            const fecha_nacimiento = document.querySelector('#autor_fecha_nacimiento').value;
            const nacionalidad = document.querySelector('#autor_nacionalidad').value.trim();
            const correo_electronico = document.querySelector('#autor_correo').value.trim();

            const faltantes = [];
            if (!nombre) faltantes.push('nombre');
            if (!apellido) faltantes.push('apellido');

            if (faltantes.length) {
                notify({
                    type: 'error',
                    message: 'el campo ' + faltantes.join(', ') + ' es obligatorio'
                });
                return;
            }

            const autor = {
                nombre,
                apellido,
                fecha_nacimiento,
                nacionalidad,
                correo_electronico
            };

            const response = await fetch(id ? `/api/autores/${id}` : '/api/autores', {
                method: id ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(autor)
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'No se pudo guardar el autor');
            }

            notify({
                type: 'success',
                message: id ? 'Autor actualizado correctamente' : 'Autor guardado correctamente'
            });
            location.reload();
        } catch (error) {
            notify({
                type: 'error',
                message: error.message || 'Ocurrio un error al guardar el autor'
            });
        }
    }
}

customElements.define('autor-form', AutorForm);