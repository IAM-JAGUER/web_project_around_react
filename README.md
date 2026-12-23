# Around The U.S. — React

Migración a React y TypeScript del proyecto "Alrededor de los EE.UU.". La aplicación carga el perfil
del usuario y las tarjetas desde la API, y permite editar el perfil y el avatar, agregar tarjetas,
dar o quitar "me gusta", eliminar tarjetas propias y ampliar las imágenes.

## Funcionalidad

- Renderizado del perfil y de las tarjetas obtenidos de la API.
- Edición del perfil con un formulario controlado, precargado con los datos actuales.
- Cambio del avatar mediante un formulario no controlado con `useRef`.
- Creación de nuevas tarjetas con un formulario controlado; la tarjeta nueva aparece al inicio.
- Like y quitar like actualizando el estado local a partir de la respuesta de la API.
- Eliminación de tarjetas propias con ventana emergente de confirmación.
- Apertura y cierre de las ventanas emergentes (perfil, avatar, nueva tarjeta, imagen y borrado).
- Estado global del usuario conectado mediante `CurrentUserContext`.

## Tecnologías

- React
- TypeScript
- Vite
- CSS con metodología BEM

## Cómo ejecutar

```bash
npm install
npm run dev
```

El proyecto se ejecuta en `http://localhost:3000`.

También puedes compilar y revisar la compilación con:

```bash
npm run build
npm run lint
```

Proyecto académico del programa de desarrollo web de TripleTen.
