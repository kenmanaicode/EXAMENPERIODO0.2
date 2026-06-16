document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();

    document.getElementById('categorias').addEventListener('change', (event) => {
        const categoriaSeleccionada = event.target.value;
        cargarProductos(categoriaSeleccionada);
    });
});

function cargarCategorias() {
    const categorias = document.getElementById('categorias');
    fetch('https://dummyjson.com/recipes/tags')
    .then(respuesta => respuesta.json())
    .then(datos => {
        categorias.innerHTML = '';

        datos.forEach(tag => {
            categorias.appendChild(new Option(tag, tag));
        });
        cargarProductos(datos[0]);
    })
    .catch(error => console.log('¡Ocurrió un error al momento de cargar los datos!', error));
}

function cargarProductos(categoria) {
    const listaRecetas = document.getElementById('listaRecetas');
    fetch(`https://dummyjson.com/recipes/tag/${categoria}`)
        .then(respuesta => respuesta.json())
        .then(datos => {
            listaRecetas.innerHTML = '';

            datos.recipes.forEach(producto => {
                const tarjetaProducto = document.createElement('div');
                tarjetaProducto.innerHTML = `
                    <img src="${producto.image}" alt="${producto.name}">
                    <div>
                        <h3>${producto.name}</h3>
                        <p><strong>Dificultad:</strong> ${producto.difficulty}</p>
                        <h4>Tiempo de preparación: ${producto.prepTimeMinutes} min</h4>
                    </div>
                `;
                listaRecetas.appendChild(tarjetaProducto);
            });
            console.log(datos.recipes);
    })
    .catch(error => console.log('¡Ocurrió un error al cargar las recetas!', error));
}