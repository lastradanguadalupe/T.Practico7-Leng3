$(document).ready(function() {
    
    $('#registroForm').on('submit', function(event) {
        event.preventDefault();

        let nombre = $('#nombre').val().trim();
        let apellido = $('#apellido').val().trim();
        let dni = $('#dni').val().trim();
        let correo = $('#correo').val().trim();

        if (!validarSoloLetras(nombre)) {
            alert("El campo 'Nombre' solo debe contener letras.");
            return; 
        }

        if (!validarSoloLetras(apellido)) {
            alert("El campo 'Apellido' solo debe contener letras.");
            return;
        }

        if (!validarSoloNumeros(dni)) {
            alert("El campo 'DNI' solo debe contener números.");
            return;
        }

        agregarFilaATabla(nombre, apellido, dni, correo);

        $('#registroForm')[0].reset();
    });


    function validarSoloLetras(texto) {
        let regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        return regexLetras.test(texto);
    }

    
    function validarSoloNumeros(texto) {
        let regexNumeros = /^[0-9]+$/;
        return regexNumeros.test(texto);
    }

    
    function agregarFilaATabla(nombre, apellido, dni, correo) {
        let nuevaFila = `
            <tr>
                <td>${nombre}</td>
                <td>${apellido}</td>
                <td>${dni}</td>
                <td>${correo}</td>
            </tr>
        `;
        
        
        $('#tablaDatos tbody').append(nuevaFila);
    }
});