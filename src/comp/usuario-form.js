class UsuarioForm extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <h2>Crear Usuario</h2>

            <input id="usuario_id_hidden" type="hidden">

            <div class="campo-formulario">
                <label for="usuario_nombre">Nombre</label>
                <input id="usuario_nombre" placeholder="Nombre">
            </div>

            <div class="campo-formulario">
                <label for="usuario_apellido">Apellido</label>
                <input id="usuario_apellido" placeholder="Apellido">
            </div>

            <div class="campo-formulario">
                <label for="usuario_correo">Correo</label>
                <input id="usuario_correo" placeholder="Correo">
            </div>

            <div class="campo-formulario">
                <label for="usuario_tipo">Tipo de usuario</label>
                <input id="usuario_tipo" placeholder="Tipo de usuario">
            </div>

            <button class="btn-guardar" id="btnGuardarUsuario">Guardar Usuario</button>
        `;

        this.querySelector('#btnGuardarUsuario')
            .addEventListener('click', () => this.guardarUsuario());
    }

    async guardarUsuario() {
        try {
            const id = document.querySelector('#usuario_id_hidden').value;

            const nombre = document.querySelector('#usuario_nombre').value.trim();
            const apellido = document.querySelector('#usuario_apellido').value.trim();
            const correo = document.querySelector('#usuario_correo').value.trim();
            const tipo_usuario = document.querySelector('#usuario_tipo').value.trim();

            const faltantes = [];
            if (!nombre) faltantes.push('nombre');
            if (!apellido) faltantes.push('apellido');
            if (!correo) faltantes.push('correo');
            if (!tipo_usuario) faltantes.push('tipo de usuario');

            if (faltantes.length) {
                notify({
                    type: 'error',
                    message: 'Te falta completar: ' + faltantes.join(', ')
                });
                return;
            }

            const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const tiposPermitidos = ['alumno', 'profesor', 'administrador'];

            if (!regexCorreo.test(correo)) {
                notify({
                    type: 'error',
                    message: 'El correo electrónico no tiene un formato válido'
                });
                return;
            }

            if (!tiposPermitidos.includes(tipo_usuario.toLowerCase())) {
                notify({
                    type: 'error',
                    message: 'El tipo de usuario debe ser alumno, profesor o administrador'
                });
                return;
            }

            const usuario = {
                nombre,
                apellido,
                correo,
                tipo_usuario: tipo_usuario.toLowerCase()
            };

            const response = await fetch(id ? `/api/usuarios/${id}` : '/api/usuarios', {
                method: id ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(usuario)
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(data.error || 'No se pudo guardar el usuario');
            }

            notify({
                type: 'success',
                message: id ? 'Usuario actualizado correctamente' : 'Usuario guardado correctamente'
            });
            location.reload();
        } catch (error) {
            notify({
                type: 'error',
                message: error.message || 'Ocurrio un error al guardar el usuario'
            });
        }
    }
}

customElements.define('usuario-form', UsuarioForm);