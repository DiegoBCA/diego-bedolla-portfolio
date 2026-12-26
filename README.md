# Portafolio Web — Diego Bedolla Carrillo

Portafolio estático, sobrio y bilingüe (`EN` / `ES`) diseñado para reclutadores y equipos técnicos de **Inteligencia Artificial** y **Ciberseguridad**.

## Características
- **Cambio de idioma instantáneo (`EN` / `ES`)** que también actualiza automáticamente los enlaces de descarga hacia tus CVs en el idioma seleccionado.
- **Filtros por carril:** `All` / `AI & ML` / `Cybersecurity` / `Hardware & Systems`.
- **100 % métricas reales y verificables** extraídas directamente de tus repositorios en `github.com/DiegoBCA`.
- **Cero dependencias de build:** abre directamente `index.html` o despliega en **GitHub Pages** / **Vercel** en menos de 1 minuto.

## Cómo probarlo localmente
```bash
cd Empleo/portafolio
python3 -m http.server 8080
# Abre http://localhost:8080
```

## Cómo desplegarlo en producción (Vercel o GitHub Pages)
Antes de subir la carpeta `portafolio/` como repo independiente:
1. Copia los 4 PDFs de `../cv/*.pdf` dentro de `portafolio/cv/`.
2. En `app.js`, cambia `../cv/CV_AI_${suffix}.pdf` por `./cv/CV_AI_${suffix}.pdf` (y lo mismo para `CV_Cybersecurity`).
3. Sube a tu repo `DiegoBCA/diegobca.github.io` (GitHub Pages) o despliega en Vercel.
4. Agrega la URL pública en tus CVs, LinkedIn y bio de GitHub.
