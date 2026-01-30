# Rick & Morty Character Viewer

Aplicación web interactiva para visualizar informacion, realizar busquedas y votar por personajes de Rick and Morty.


# Descripción General del Proyecto

Esta aplicación web consume la API pública de Rick and Morty para mostrar una galería interactiva de personajes donde los usuarios pueden:

- Ver la información basica de cada personaje (imagen, nombre, estado, especie).
- Votar con "Like" o "Dislike" a cada personaje.
- Filtrar personajes por nombre, estado y especie.
- VisualiZar sus votos guardados automáticamente.


# Instrucciones para Ejecutar la App

Requisitos Previos:

Tener instalado Node.js y npm (se instala automáticamente con Node.js)

Pasos de Instalación:

1. Clonar el repositorio
   bash
   git clone <URL_DE_TU_REPOSITORIO>
   cd rick-morty-viewer

2. Instalar las dependencias
   bash
   npm install

   Este comando descarga las librerías necesarias (React, Vite, etc.)

3. Ejecutar la aplicación en modo desarrollo
   bash
   npm run dev

4. Abrir en el navegador

   En el navegador, abrir el link que aparece como "Local" en la terminal.


# Cómo se Consumió la API

Endpoint Utilizado:

La aplicación consume la Rick and Morty API, una API REST pública y gratuita

https://rickandmortyapi.com/api/character

Documentación oficial:

https://rickandmortyapi.com/documentation

Se utilizó la función nativa "fetch()" de JavaScript para realizar peticiones HTTP:

javascript
const API_URL = 'https://rickandmortyapi.com/api/character'

const fetchCharacters = async () => {
  try {
    setLoading(true)
    const response = await fetch(`${API_URL}?page=1`)
    const data = await response.json()
    setCharacters(data.results)
  } catch (err) {
    setError('Error al cargar personajes')
    console.error('Error:', err)
  } finally {
    setLoading(false)
  }
}


Por cada personaje, la API proporciona id, nombre del personaje, estado (Alive, Dead, Unknown), especie (Human, Alien), género, URL de la imagen del personaje, planeta de origen y ubicación actual del personaje. Sin embargo, en mi proyecto solo se muestra imagen, nombre, estado y especie.

- Se carga la página de resultados (20 personajes)
- La petición es asíncrona usando "async/await"
- Se implementa manejo de errores con try-catch
- Se muestra un loader animado mientras se cargan los datos


# Estructura del Código

rick-morty-viewer/
    
    public/                    --Archivos estáticos
    src/                       --Código fuente
       
        components/            --Componentes React
            Filters.jsx        --Permite filtrar por nombre, estado y especie, incluye botón para limpiar filtros
            Filters.css        --Estilo de filtros
            Loading.jsx        --Muestra una animación de portal mientras se cargan los datos
            Loading.css        --Estilo del loader
   
    App.jsx                    --Realiza las peticiones a la API, gestiona los votos e implementa la lógica de filtrado
    App.css                    --Estilo de la app
    main.jsx                   --Punto de entrada de React
    index.css                  --Estilos globales y variables CSS

index.html                     --HTML principal
package.json                   --Dependencias y scripts del proyecto
vite.config.js                 --Configuración de Vite
README.md                      --Este archivo


# Funcionalidades Adicionales

1. Sistema de filtros:
- Filtro por nombre 
- Filtro por estado
- Filtro por especie
- Los filtros se pueden combinar entre sí
- Botón para limpiar todos los filtros

2. Persistencia de datos:
- Los votos se guardan en localStorage
- Los votos persisten al recargar la página

3. Diseño responsive:
- Mobile-first design
- Grid que se ajusta automáticamente según el tamaño de pantalla

4. Animaciones y estilos visuales:
- Loader animado
- Transiciones suaves
- Animaciones en botones al hacer click
- Colores por estado; verde para personajes vivos, rojo para muertos y amarillo para desconocido
- Colores por puntaje; verde para positivo, rojo para negativo y amarillo para neutro (0)

5. Mensajes:
- Mensaje de error con opción de reintento
- Mensaje cuando no hay resultados en los filtros



# Decisiones Técnicas

1. Se usa React porque permite dividir la interfaz en componentes pequeños (Card, Button, Filter), esto hace el código más ordenado y reutilizable.

2. Se usa Vite por su velocidad, cuando se guarda un archivo la app se actualiza al instante y sin recargar toda la página.

3. Usa persistencia con localStorage porque no requiere backend y es sencillo de implementar ya que es una API nativa del navegador.

4. Los filtros funcionan con el operador AND (no OR) ya que asi los filtros se combinan y deben cumplirse todos, esto limita más los resultados.












