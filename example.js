let estudiantes = [];
let editar = -1;

const cargar = () => {
    const datos = localStorage.getItem('estudiantes');
    estudiantes = datos ? JSON.parse(datos) : [
        { nombre: "Juan", apellido: "García", materia: "Matemáticas", nota: 8.5 },
        { nombre: "María", apellido: "López", materia: "Literatura", nota: 9.0 }
    ];
    mostrar();
};

const guardar = (e) => {
    e.preventDefault();
    
    const est = {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        materia: document.getElementById("materia").value,
        nota: parseFloat(document.getElementById("nota").value)
    };

    if (editar !== -1) {
        estudiantes[editar] = est;
        editar = -1;
    } else {
        estudiantes.push(est);
    }

    localStorage.setItem('estudiantes', JSON.stringify(estudiantes));
    document.querySelector("form").reset();
    mostrar();
};

const mostrar = () => {
    const tbody = document.getElementById("tabla");
    tbody.innerHTML = "";

    estudiantes.forEach((est, i) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${est.nombre}</td>
            <td>${est.apellido}</td>
            <td>${est.materia}</td>
            <td>${est.nota}</td>
            <td>
                <button class="btn-edit" onclick="edita(${i})">Editar</button>
                <button class="btn-delete" onclick="elimina(${i})">Eliminar</button>
            </td>
        `;
        tbody.appendChild(fila);
    });
};

const edita = (i) => {
    const est = estudiantes[i];
    document.getElementById("nombre").value = est.nombre;
    document.getElementById("apellido").value = est.apellido;
    document.getElementById("materia").value = est.materia;
    document.getElementById("nota").value = est.nota;
    editar = i;
};

const elimina = (i) => {
    if (confirm("¿Eliminar?")) {
        estudiantes.splice(i, 1);
        localStorage.setItem('estudiantes', JSON.stringify(estudiantes));
        mostrar();
    }
};

document.addEventListener('DOMContentLoaded', cargar);