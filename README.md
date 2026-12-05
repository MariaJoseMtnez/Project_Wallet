# 💶 DAW Wallet — Gestor de Gastos y Presupuestos

Aplicación web frontend desarrollada con **JavaScript moderno (ES6+)** y **Vite** para el control personal de ingresos, gastos y balance financiero, siguiendo una arquitectura modular por capas.

---

## ✨ Funcionalidades actuales

- **Alta y eliminación de movimientos:** Registro de ingresos y gastos con validación de formulario (concepto, importe positivo, tipo y categoría).
- **Resumen financiero en tiempo real:** Cálculo automático de ingresos totales, gastos totales y balance neto.
- **Persistencia local:** Almacenamiento automático en `localStorage` mediante serialización segura de instancias con campos privados (`#`).
- **Interfaz reactiva y accesible:** Actualización dinámica del DOM mediante creación segura de nodos (`createElement`, `textContent`) y delegación de eventos.

---

## 🛠️ Tecnologías y conceptos aplicados

- **HTML5 & CSS3:** Diseño *responsive* con CSS Grid y Flexbox.
- **JavaScript (ES6+):**
  - Programación Orientada a Objetos con campos privados (`#`), *getters* y serialización (`aObjetoPlano()`).
  - Arquitectura modular con **ES Modules** (`Movimiento.js`, `storage.js`, `ui.js`, `main.js`).
  - Manipulación del DOM, `dataset` y delegación de eventos.
  - Programación funcional con métodos de arrays (`.map()`, `.filter()`, `.reduce()`).
  - Persistencia en el navegador con `localStorage` y `JSON`.
- **Herramientas:** Vite y Yarn.

---

## 📂 Estructura del proyecto

```text
wallet/
├── index.html          # Estructura principal de la interfaz
├── package.json        # Dependencias y scripts de Vite
└── src/
    ├── style.css       # Estilos de la aplicación
    ├── Movimiento.js   # Modelo de datos (Clase con campos privados y getters)
    ├── storage.js      # Capa de persistencia en localStorage
    ├── ui.js           # Capa de vista y renderizado en el DOM
    └── main.js         # Controlador principal y gestión de eventos
