# Blacksay - Coach IA de Trabajo en Equipo

Blacksay es una app web para coaching de equipos académicos. Usa DeepSeek para analizar situaciones de free-riding, roles de Belbin y conversaciones difíciles dentro de grupos universitarios.

## Modos de uso

### Modo A: con servidor proxy

Es el modo recomendado porque la API key queda en el servidor y no llega al navegador.

```bash
npm install
copy .env.example .env
npm start
```

Luego abre:

```text
http://localhost:3000/equilibra.html
```

El nombre del archivo HTML se conserva para no romper rutas existentes, pero la marca visible de la app es Blacksay.

### Modo B: Netlify gratis

Netlify sirve el HTML como sitio estático y ejecuta `netlify/functions/chat.js` como proxy serverless. La ruta pública sigue siendo `/api/chat`, definida en `netlify.toml`, así que el navegador nunca recibe la API key.

1. Sube este proyecto a GitHub.
2. En Netlify, crea un sitio nuevo desde ese repositorio.
3. Usa estos ajustes de build:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
4. En Site configuration > Environment variables, agrega:

```env
DEEPSEEK_API_KEY=sk-tu-clave-aqui
```

5. Haz deploy. La app quedará en una URL tipo:

```text
https://tu-sitio.netlify.app/equilibra.html
```

También puedes abrir la raíz del sitio; Netlify la redirige a `equilibra.html`.

### Modo C: HTML directo

También puedes abrir `equilibra.html` con doble clic. En ese modo el navegador pedirá una API key de DeepSeek y la guardará solo en `sessionStorage` hasta cerrar la pestaña.

## Variables de entorno

```env
DEEPSEEK_API_KEY=sk-tu-clave-aqui
PORT=3000
```

La variable antigua `DEEPSEK_KEY` todavía funciona como respaldo, pero se recomienda usar `DEEPSEEK_API_KEY`.

## Estructura

```text
equilibra.html      Interfaz de Blacksay
server.js           Proxy local hacia DeepSeek
netlify.toml        Configuración para publicar en Netlify
netlify/functions/  Proxy serverless para Netlify
package.json        Dependencias y scripts
.env                API key local, no subir a repositorios
.env.example        Plantilla de variables de entorno
```

## Seguridad

- No subas `.env` a Git.
- Usa el proxy para presentaciones o despliegues.
- El modo directo es útil para demos rápidas, pero expone la clave en el navegador del usuario.
