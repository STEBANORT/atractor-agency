# Atractor Agency

Proyecto React/TanStack Start independiente. Migración a Vercel mediante Nitro.

1. Subir los archivos de esta carpeta a un repositorio privado de GitHub.
2. Importar en Vercel, usar detección TanStack Start, Node 22 (actualizado), sin forzar directorio de salida. Configurar NITRO_PRESET=vercel si fuera necesario.
3. Crear proyecto Supabase y ejecutar supabase/setup.sql en SQL Editor. Configurar SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en Vercel (solo servidor, nunca VITE_).
4. Opcional: verificar dominio de envío en Resend y configurar RESEND_API_KEY, LEAD_EMAIL_FROM y LEAD_EMAIL_TO. Los prospectos se guardan aunque la notificación falle.
5. Verificar compilación, rutas, imágenes, formulario con un prospecto de prueba y registro en Supabase. Añadir protección antispam/rate limiting antes de exposición pública.
6. Solo después conectar atractor.agency y www en Vercel y aplicar los DNS indicados allí. Mantener los registros de correo existentes.

Las demostraciones y el chat existente son simulaciones locales; no constituyen un agente IA conectado. El favicon es un recorte del logo suministrado. No se han configurado cuentas externas ni probado despliegue real.
