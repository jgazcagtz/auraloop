# AuraLoop — React POC

**Concepto:** app social para descubrir personas y planes cercanos con intereses compatibles: “farmea aura”. UI **dark‑mode**, colores **negro, violeta & lima**.

## Demo rápida
Abre `demo.html` y navega sin instalar nada.

## Run local
```bash
npm install
npm run dev   # Vite dev server (http://localhost:5173)
```

## Build producción
```bash
npm run build   # genera ./dist
npm run preview # sirve ./dist
```

## Interacciones
- Deslizar tarjetas (pasar, saludar, dar aura)
- Ver y crear planes locales
- Abrir chats y matches
- Filtros por tiempo y vibe
- Navegación con barra inferior y móvil responsive

## Estructura
```
aura-loop/
├─ public/
│   ├─ auraloop-logo.svg   # logo principal
│   └─ favicon.svg        # icono del sitio
├─ src/
│   ├─ App.jsx            # lógica e UI completa (ver código adj.)
│   ├─ styles.css         # estilos dark‑mode & tema (lime, violet)
│   └─ main.jsx            # bootstrap React
├─ demo.html               # demo estática con todo incluido
├─ README.md               # este archivo
├─ package.json            # dependencias (react, lucide‑react, vite)
└─ vite.config.js         # config Vite + React plugin
```

## Seguridad
- Los perfiles/ubicaciones son ficticios.
- En producción mostrar solo distancia aproximada.
- Pedir consentimiento antes de compartir punto exacto.
- Verificación, bloqueos y notificaciones de abuso son obligatorios.

---

**¡Listo!** La app está empaquetada y lista para subir a GitHub y Vercel.
