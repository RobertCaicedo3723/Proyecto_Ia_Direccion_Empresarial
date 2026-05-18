# Proyecto IA Direccion Empresarial

## Blacksay: Coach IA de Equipos

Blacksay es una aplicacion web de inteligencia artificial para apoyar el trabajo en equipo en contextos academicos y empresariales. Su objetivo es ayudar a estudiantes o integrantes de equipos a analizar problemas de aporte desigual, free-riding, conflictos de rol y conversaciones dificiles dentro de un grupo.

La aplicacion usa un frontend HTML/CSS/JavaScript y un proxy en Node.js para conectarse con la API de DeepSeek sin exponer la clave privada en el navegador.

## Funcionalidades principales

- Chat con IA especializada en trabajo en equipo.
- Analisis basado en roles de equipo de Belbin.
- Identificacion de situaciones de free-riding.
- Recomendaciones practicas para mejorar la coordinacion del grupo.
- Modo de simulacion para practicar conversaciones dificiles.
- Exportacion de la conversacion en archivo `.txt`.
- Soporte para uso local y despliegue gratuito en Netlify.

## Tecnologias usadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- DeepSeek API
- Netlify Functions

## Estructura del proyecto

```text
.
├── equilibra.html              # Interfaz principal de Blacksay
├── server.js                   # Servidor local y proxy hacia DeepSeek
├── netlify.toml                # Configuracion de despliegue en Netlify
├── netlify/functions/chat.js   # Funcion serverless para Netlify
├── scripts/build.js            # Script que genera la carpeta dist
├── package.json                # Scripts y dependencias del proyecto
├── package-lock.json           # Versiones bloqueadas de dependencias
├── .env.example                # Ejemplo de variables de entorno
├── .gitignore                  # Archivos excluidos del repositorio
└── README_PROXY.md             # Notas tecnicas del proxy y despliegue
```

## Requisitos

Antes de ejecutar el proyecto necesitas:

- Node.js instalado.
- Una API key de DeepSeek.
- Git instalado si deseas subir cambios al repositorio.

## Instalacion local

Clona el repositorio:

```bash
git clone https://github.com/RobertCaicedo3723/Proyecto_Ia_Direccion_Empresarial.git
cd Proyecto_Ia_Direccion_Empresarial
```

Instala las dependencias:

```bash
npm install
```

Crea un archivo `.env` a partir del ejemplo:

```bash
copy .env.example .env
```

Edita `.env` y agrega tu clave:

```env
DEEPSEEK_API_KEY=sk-tu-clave-aqui
PORT=3000
```

Ejecuta el servidor:

```bash
npm start
```

Abre la aplicacion en:

```text
http://localhost:3000/equilibra.html
```

## Despliegue en Netlify

El proyecto esta preparado para desplegarse gratis en Netlify. Netlify publicara los archivos estaticos y usara una Function para proteger la API key.

Configuracion recomendada:

```text
Build command: npm run build
Publish directory: dist
Functions directory: netlify/functions
```

Luego agrega esta variable de entorno en Netlify:

```env
DEEPSEEK_API_KEY=sk-tu-clave-aqui
```

Cuando el deploy termine, la app podra abrirse en una URL como:

```text
https://tu-sitio.netlify.app/
```

## Scripts disponibles

```bash
npm start
```

Inicia el servidor local en el puerto configurado.

```bash
npm run build
```

Genera la carpeta `dist/` para publicacion en Netlify.

## Seguridad

- No subas el archivo `.env` al repositorio.
- La clave de DeepSeek debe guardarse como variable de entorno.
- En produccion, usa Netlify Functions o el servidor proxy para evitar exponer la API key.
- El archivo `.env.example` solo contiene valores de ejemplo.

## Autor

Proyecto desarrollado para Direccion Empresarial.

Repositorio:

```text
https://github.com/RobertCaicedo3723/Proyecto_Ia_Direccion_Empresarial
```
