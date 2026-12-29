# Weleli AI Hyzu 4.8 Max

Aplicación web enfocada exclusivamente en plantas. Incluye interfaz de chat adaptable a móviles, historial local, adjuntar fotografías, herramientas botánicas, proyectos de cultivo y preferencias.

## Ejecutar localmente

1. Instala Node.js 20 o superior.
2. En esta carpeta ejecuta `npm install`.
3. Copia `.env.example` como `.env`.
4. Pega tu clave de API de OpenAI en `OPENAI_API_KEY` dentro de `.env`.
5. Ejecuta `npm start`.
6. Abre `http://localhost:3000`.

La clave de OpenAI se mantiene en el servidor, nunca en el HTML del navegador. No publiques el archivo `.env` ni lo compartas.

## Publicar

Despliega la carpeta en un hosting que ejecute Node.js y configure las variables de entorno `OPENAI_API_KEY`, `OPENAI_MODEL` y opcionalmente `PORT`. El endpoint `/api/chat` debe permanecer en el mismo origen que la interfaz.

## Nota

Esta entrega es el código de una aplicación web funcional, no una app ya publicada en Google Play. El chat con IA requiere configurar una clave válida de OpenAI y ejecutar/desplegar el servidor. Historial y proyectos se guardan localmente en el navegador del usuario.
