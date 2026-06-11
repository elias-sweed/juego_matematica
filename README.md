# Aventura Matemática — 2° Grado

Juego educativo de matemáticas para niños de 7-8 años (segundo grado de primaria).

## Características

- 30 preguntas en 3 niveles (Inicio, Intermedio, Avanzado)
- Interacción solo con botones y tarjetas (sin teclado)
- Diseño colorido, tipografía grande y responsive
- Puntuación, estrellas, medallas y trofeos
- Progreso guardado en el navegador
- Sonidos opcionales con Web Audio API

## Inicio rápido

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilar para producción |
| `npm run preview` | Vista previa del build |

## Estructura del proyecto

```
src/
├── assets/          # Recursos gráficos
├── components/      # Componentes reutilizables
├── data/            # Banco de 30 preguntas
├── hooks/           # Lógica de estado y sonido
├── pages/           # Pantallas del juego
└── types/           # Tipos TypeScript
```

## Tecnologías

- React 19
- Vite 8
- TypeScript
