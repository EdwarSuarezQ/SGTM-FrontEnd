# SGTM · Frontend

[![CI](https://github.com/EdwarSuarezQ/SGTM-FrontEnd/actions/workflows/ci.yml/badge.svg)](https://github.com/EdwarSuarezQ/SGTM-FrontEnd/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

Interfaz web del **Sistema de Gestión de Transporte Marítimo (SGTM)** para el puerto de Buenaventura: embarques, rutas, embarcaciones, almacenes, personal, facturas y tareas en un solo panel, con vistas distintas según el rol del usuario.

**[Ver la aplicación en vivo](https://sgtm.vercel.app)** · Pulsa **Entrar como demo** para probarla sin registrarte (cuenta de administrador en modo solo lectura).

API: [SGTM-BackEnd](https://github.com/EdwarSuarezQ/SGTM-BackEnd)

![Panel principal](docs/panel.jpg)

---

## Capturas

| Inicio de sesión | Lista de embarques |
|---|---|
| ![Inicio de sesión](docs/login.jpg) | ![Lista de embarques](docs/embarques.jpg) |

| Formulario en su propia página | Menú contraído a íconos |
|---|---|
| ![Formulario de embarque](docs/formulario.jpg) | ![Menú contraído](docs/menu-contraido.jpg) |

| Carga con esqueletos |
|---|
| ![Esqueletos de carga en la lista de embarques](docs/esqueleto.jpg) |

<p align="center">
  <img src="docs/movil-panel.jpg" alt="Panel en móvil" width="260">
  &nbsp;&nbsp;
  <img src="docs/movil-menu.jpg" alt="Menú en móvil" width="260">
  &nbsp;&nbsp;
  <img src="docs/movil-esqueleto.jpg" alt="Esqueletos de carga en móvil" width="260">
</p>

## Funcionalidades

- **Acceso:** inicio de sesión y botón **Entrar como demo** sin credenciales.
- **Panel:** resumen de personal, tareas y almacenes, actividad reciente y accesos rápidos.
- **Siete módulos:** tareas, embarques, rutas, facturas, personal, embarcaciones y almacenes, con búsqueda, filtros y paginación.
- **Formularios en páginas propias** (`/embarques/nuevo`, `/embarques/:id/editar`…), con validación campo por campo y enlace para volver a la lista.
- **Permisos por rol:** el administrador ve todo; el empleado, sus tareas y la información de consulta; el cliente, embarques y facturas. Las rutas sin permiso no se muestran en el menú.
- **Menú lateral:** en computador, el botón ☰ de la barra superior lo contrae a una franja de íconos (con el nombre al pasar el mouse) y recuerda tu elección; en móvil se abre como panel deslizable.
- **Estadísticas y exportación** de datos a Excel.
- **Servidor dormido:** si la API tarda más de 3 s en responder, aparece el aviso «Despertando el servidor…».
- **Esqueletos de carga:** mientras llegan los datos, tablas, tarjetas, formularios y paneles muestran bloques grises con la forma del contenido en lugar de un indicador giratorio.
- **Carga por partes:** cada página se descarga solo cuando se visita.

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | React 18, React Router 6, Tailwind CSS, Heroicons, lucide-react |
| Formularios | react-select, country-state-city |
| Peticiones | axios (con token JWT) |
| Notificaciones | react-hot-toast |
| Exportación | exceljs |
| Calidad | ESLint |
| CI / despliegue | GitHub Actions, Vercel |

---

## Instalación local

Requisitos: Node.js 22 o superior y la [API](https://github.com/EdwarSuarezQ/SGTM-BackEnd) en ejecución.

```bash
git clone https://github.com/EdwarSuarezQ/SGTM-FrontEnd.git
cd SGTM-FrontEnd
npm install
cp .env.example .env
npm run dev
```

### Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL de la API **sin** `/api` al final (por ejemplo `http://localhost:4000`) |

Recuerda añadir la URL del frontend a `CORS_ORIGIN` en el `.env` de la API.

### Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo de Vite |
| `npm run build` | Compila la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la compilación |
| `npm run lint` | Revisa el código con ESLint |

GitHub Actions ejecuta `lint` y `build` en cada push y pull request.

## Estructura

```
src/
├── api/            # Peticiones a la API por módulo
├── components/     # Menú, barra superior, tablas, filtros y formularios de cada módulo
├── context/        # Sesión del usuario
├── hooks/          # Lógica compartida de los formularios
├── pages/          # Páginas de cada módulo
│   └── formularios/  # Páginas de crear y editar
├── utils/          # Fechas, opciones de listas y validación
├── App.jsx         # Rutas y permisos por rol
└── main.jsx        # Punto de entrada
docs/               # Capturas del README
```

## Autor

**Edwar Suárez** · [GitHub](https://github.com/EdwarSuarezQ)

[Ver](https://sgtm.vercel.app)
