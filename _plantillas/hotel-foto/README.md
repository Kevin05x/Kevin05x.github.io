# Molde: web de hotel con fotografía (aprobado por Kevin el 4-dic-2026)
Usar solo si el hotel tiene fotos buenas para la portada (ideal 1280 px o más).
1. Copiar `clientes/hotel_robin.json` a `clientes/<negocio>.json` y cambiar datos, colores, textos, habitaciones, puntos de "Mire la habitación de cerca" (x %, y % sobre la foto), reseñas reales (o lista vacía) y galería.
2. Poner sus fotos y logo en `clientes/<negocio>_img/` (WebP).
3. `python3 build.py clientes/<negocio>.json ../../demos/<carpeta>/index.html`
4. Probar a 1366 y 390 px, publicar y comprobar 200.
Ejemplo público para enviar: https://kevin05x.github.io/ejemplos/hotel/ (`clientes/ejemplo.json`, fotos de Unsplash enlazadas).
