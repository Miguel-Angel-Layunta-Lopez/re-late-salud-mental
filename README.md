# Re-Late · Cuidado de la Salud Mental

Aplicación web **local-first** para el seguimiento del bienestar emocional y la salud mental.
Todos los registros se cifran y se guardan **solo en tu dispositivo**. No hay cuentas, no hay
servidores, no hay telemetría.

Pensada para llevarse a consulta: no diagnostica, pero describe con precisión lo que ocurre
entre una sesión y la siguiente.

---

## Qué incluye

- **Diario emocional**: ánimo, ansiedad, energía, horas de sueño, cigarrillos, emociones y notas.
- **Calendario de días con depresión**: mapa de color mensual por gravedad y síntomas.
- **Constantes vitales**: tensión arterial y pulso con clasificación orientativa.
- **Tabaquismo**: índice tabáquico en paquetes-año y cálculo del ahorro.
- **Alcohol**: cribado AUDIT-C de 3 ítems (0-12).
- **Otras adicciones**: registro de impulso (0-10), horas y gasto semanal.
- **Ideación autolítica**: grado ordinal C-SSRS y episodios semanales.
- **Medicación**: pauta, tomas del día y cálculo de adherencia.
- **Cuestionarios**: PHQ-9 (depresión) y GAD-7 (ansiedad).
- **Gráficas**: evolución por métrica, comparativa normalizada y progreso entre periodos.
- **Histórico**: línea de tiempo filtrable por tipo, fecha y texto.
- **Informe**: documento del periodo elegido, exportable a PDF y CSV.
- **TCC**: registro de pensamientos y tareas del psicólogo.
- **Plan de seguridad** y **protocolo de calma** (respiración 4-7-8 y caja, grounding 5-4-3-2-1).
- **Enlaces** a Re-Late Nutrición y Re-Late Ejercicio.

---

## Privacidad

- Cifrado **AES-256-GCM** con clave derivada mediante **PBKDF2-SHA256** (600.000 iteraciones).
- Los datos viven en `localStorage`, cifrados, bajo una contraseña que **solo tú conoces**.
- La aplicación funciona completa sin conexión: no hay ninguna llamada de red.
- La ubicación GPS solo se usa si pulsas el botón, y nunca se envía a un servidor.

**Importante**: no existe recuperación de contraseña. Sin ella, los datos son ilegibles, ni
siquiera para quien escribió el código. Es la contrapartida de no tener servidor.

### Claves de almacenamiento

| Clave | Contenido |
|---|---|
| `relate.v3` | Registros cifrados (AES-GCM) |
| `relate.v3.salt` | Sal del PBKDF2 |
| `relate.v3.iter` | Iteraciones usadas al crear la contraseña |
| `relate.v3.demo` | Datos del modo demostración, sin cifrar y aislados |
| `relate.ui` | Preferencias de interfaz (tema, contraste, tamaño, movimiento) |

---

## Requisitos

Navegador moderno con soporte de `crypto.subtle` y service workers: Chrome, Edge, Firefox,
Safari o Samsung Internet actualizados.

La aplicación debe servirse por **`https://` o `http://localhost`**. Abrir el archivo con doble
clic (`file://`) desactiva el cifrado y el service worker: en ese caso verás un aviso en la
pantalla de acceso y el botón de entrar no descifrará nada.

---

## Instalación

### En local

    python -m http.server 8080

Y abre `http://localhost:8080`.

### Publicación en GitHub Pages

1. Sube a la raíz del repositorio: `index.html`, `sw.js`, `manifest.json`, `icons/`, `README.md` y `LICENSE`.
2. Ajusta en `index.html` la meta `Content-Security-Policy` si cambias de dominio.
3. Activa Pages en **Settings → Pages**, rama `main`, carpeta `/ (root)`.
4. Espera un par de minutos y abre `https://TUUSUARIO.github.io/TUREPO/`.

### Instalación como aplicación

- **Android / escritorio (Chrome, Edge)**: icono de instalar en la barra de direcciones o menú.
- **iOS (Safari)**: Compartir → "Añadir a pantalla de inicio". iOS no usa el manifiesto, sino
  las etiquetas `apple-*` del `<head>`, que ya están incluidas.

---

## Uso diario

1. Crea una contraseña de **al menos 10 caracteres** y anótala en un lugar seguro.
2. Registra el diario cuando te vaya bien hacerlo; no hace falta rellenarlo todo cada día.
3. Marca los días duros en el calendario por gravedad: el color ya cuenta la historia.
4. Antes de la consulta, genera el informe del periodo y guárdalo en PDF.
5. Si algo te desborda, el botón **SOS** (o la tecla **S**) abre el protocolo de calma.

El bloqueo automático se activa a los 15 minutos de inactividad y al volver a la app tras
más de 5 minutos en segundo plano.

---

## Instrumentos clínicos utilizados

| Instrumento | Qué mide | Uso en la app |
|---|---|---|
| **PHQ-9** | Depresión, 9 ítems, últimas 2 semanas | Puntuación 0-27 y categoría |
| **GAD-7** | Ansiedad, 7 ítems, últimas 2 semanas | Puntuación 0-21 y categoría |
| **AUDIT-C** | Consumo de riesgo de alcohol, 3 ítems | Puntuación 0-12 |
| **C-SSRS** | Gravedad de ideación autolítica | Grado ordinal 0-5 |

Son instrumentos de **autoinforme y cribado**. No sustituyen la entrevista clínica ni emiten
diagnóstico. En el AUDIT-C, el punto de corte orientativo es ≥4 en hombres y ≥3 en mujeres.

---

## Estructura del proyecto

| Archivo | Función |
|---|---|
| `index.html` | Aplicación completa: HTML, CSS y JavaScript en línea |
| `sw.js` | Service worker: funcionamiento sin conexión y actualización |
| `manifest.json` | Metadatos de instalación y atajos |
| `icons/` | Iconos de la aplicación |
| `README.md` | Este documento |
| `LICENSE` | Licencia MIT |

La decisión de un único `index.html` es deliberada: elimina la posibilidad de que dos archivos
queden desincronizados tras una edición, que era el fallo más frecuente de la versión anterior.

---

## Copias de seguridad

- **Privacidad → Exportar mis datos (JSON)** genera una copia **sin cifrar**. Guárdala en un
  lugar seguro y no la compartas.
- **Exportar histórico (CSV)** sirve para llevar los registros a una hoja de cálculo.
- El informe en PDF es la copia que puedes entregar a tu profesional.

`localStorage` tiene un límite de unos 5 MB por origen. Con años de registros diarios es
suficiente, pero conviene exportar de vez en cuando. Borrar los datos del sitio en el navegador
elimina todo sin posibilidad de recuperación.

---

## Resolución de problemas

| Síntoma | Causa probable | Solución |
|---|---|---|
| El botón "Entrar" no hace nada | Abierto como `file://` | Servir por `https://` o `http://localhost` |
| Sigue apareciendo la versión antigua | Service worker con caché previa | DevTools → Application → Service Workers → Update y Clear site data |
| "Contraseña incorrecta" con la correcta | Mayúsculas, acentos o teclado distinto | Revisar el layout del teclado |
| Datos vacíos tras actualizar | Se borraron los datos del sitio | Restaurar desde el JSON exportado |
| No aparece el aviso de instalar | Manifiesto o iconos incompletos | Revisar la pestaña Application → Manifest |

---

## Aviso importante

Esta aplicación **no diagnostica ni sustituye** la atención profesional. Es una herramienta de
autorregistro para llevar a consulta y observar patrones.

En caso de urgencia:

- **024** · Atención a la conducta suicida (España, 24 h, gratuito y confidencial)
- **112** · Emergencias
- **976 232 828** · Teléfono de la Esperanza, Zaragoza

---

## Autoría

Miguel Ángel Layunta López · Zaragoza · Asociación de Enfermos de Rehabilitación Cardíaca.

## Licencia

Código publicado bajo licencia **MIT**; consulta `LICENSE`. El nombre "Re-Late", el logotipo y
la identidad de la asociación **no** quedan cubiertos por esa licencia.
