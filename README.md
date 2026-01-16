# LoanSync Pro | Calculadora de Valor Presente Financiero

**LoanSync Pro** es un ecosistema financiero de alta precisión diseñado para la gestión de cartera y auditoría de capital. Combina un algoritmo de **Sincronización de Valor Presente (VP)** con un robusto **Módulo de Préstamos** funcional y un **Centro de Soporte Técnico** interactivo. Esta herramienta replica la lógica de sistemas bancarios comerciales para garantizar paridad financiera en la gestión de créditos quincenales.

---

## Estructura del Proyecto

El proyecto sigue una arquitectura Frontend limpia y profesional, optimizada para rendimiento y claridad:

```bash
    loansync-pro/
        ├── index.html          # Dashboard: Sincronización de Capital (VP)
        ├── prestamo.html       # Módulo: Creación y Amortización de Préstamos (Nuevo)
        ├── soporte.html        # Centro de Soporte: Documentación interactiva estilo API
        ├── css/
        │   ├── style.css       # Core UI: Variables globales y layout del dashboard
        │   ├── prestamos.css   # Layout específico para el flujo de créditos
        │   └── support.css     # UI Premium: Estilos para documentación y banners
        └── js/
            ├── calculator.js   # Lógica de Sincronización de saldos (Index)
            ├── logic.js        # Engine Core: Algoritmos de Amortización y Tasas
            └── ui.js           # Handler de Interfaz para el Módulo de Préstamos
```

## Tecnologías Utilizadas

* **HTML5 & CSS3**: Maquetación profesional con tipografía 'Inter' y diseño responsive basado en variables.
* **JavaScript (ES6+)**: Lógica financiera pura (Vanilla JS) sin dependencias externas para garantizar integridad de datos.
* **Font Awesome**: Iconografía técnica para una experiencia de usuario (UX) intuitiva.
* **Intl.NumberFormat API**: Formateo dinámico de moneda (USD/Local) con precisión decimal.

## Funcionalidades Principales

### 1. Sincronización de Capital (Valor Presente)

Especializado en procesos de auditoría donde se requiere extraer el capital real adeudado a partir de un saldo proyectado.

* **Algoritmo de Extracción:** Basado en anualidades vencidas para re-calcular el capital hoy.
* **Copiado Inteligente:** Sistema que limpia caracteres para exportar datos a ERPs en formato `0000.00`.

### 2. Módulo de Préstamos (Amortización Francesa)

Generador dinámico de planes de pago diseñado para nuevos desembolsos.

* **Conversión de Tasas:** Soporte nativo para EA (Efectivo Anual), EM (Efectivo Mensual) y EQ (Efectivo Quincenal).
* **Plan de Pagos Detallado:** Tabla de amortización con desglose de saldo inicial, interés, abono a capital y saldo final insoluto.
* **Precisión Bancaria:** Implementa redondeo simétrico a 2 decimales para coincidir con sistemas ERP tradicionales.

### 3. Centro de Soporte Interactivo

Documentación técnica "Developer-First" con navegación dinámica y estética de API.

* **Contenido Dinámico:** Navegación fluida que detalla algoritmos, parámetros y lógica VBA Legacy.
* **Referencia Técnica:** Incluye tablas de parámetros y grids de fórmulas financieras.

---

## Lógica y Metodología Financiera

**LoanSync Pro** elimina el error humano mediante la automatización de variables. A diferencia de calculadoras básicas, este sistema implementa:

### 1. Sincronización Automática de Cuota

El sistema calcula internamente la cuota periódica dividiendo el saldo total entre los periodos restantes (), asegurando que el flujo de caja sea consistente con el saldo proyectado:

```bash
    $$i_q = (1 + i_{base})^{\frac{1}{n}} - 1$$
```

### 2. Conversión de Tasa Efectiva Quincenal

Utiliza la fórmula de equivalencia de tasas para transformar el interés mensual en una tasa quincenal efectiva (), respetando el principio del interés compuesto:

```bash
    $i_q = (1 + i_m)^{1/2} - 1$
```

### 3. Amortización por Sistema Francés (Valor Presente)

Obtiene el capital real mediante el descuento de anualidades ordinarias:

```bash
    $VP = R \times \frac{1 - (1 + i_q)^{-n}}{i_q}$
```
---

## Funcionalidad

### Parámetros de Entrada (Inputs)

* **Interés mensual (%)**: Tasa nominal pactada.
* **Saldo total con interés**: Suma proyectada de capital más intereses pendientes.
* **Cuotas quincenales faltantes**: Periodos restantes por amortizar.

### Parámetros de Salida (Resultados)

* **Cuota Quincenal Calculada**: Confirmación visual del monto base de sincronización.
* **Capital Calculado (Salida)**: El Valor Presente real de la deuda a la fecha.
* **Tasa Quincenal Efectiva**: Desglose con 4 decimales para auditoría técnica.
* **Copiado Inteligente**: Sistema de limpieza de caracteres para exportar el capital directamente a bases de datos o Excel (formato `0000.00`).

---

## Documentación Técnica

El proyecto incluye un **Centro de Soporte (soporte.html)** interactivo donde se detalla la lógica de procesamiento interno, asegurando transparencia total para el usuario final o auditores del proceso.

---

## Sobre el Autor

**Ingeniero Jorge Pertuz M.** *Full Stack Developer & Software Architect*

Especialista en la creación de soluciones tecnológicas de alto impacto, desde herramientas financieras de precisión hasta arquitecturas SaaS escalables.

* **LinkedIn**: [Perfil Profesional - Jorge Pertuz](https://www.linkedin.com/in/ingjorgepertuz/)

---

## Disclaimer de Asesoría Profesional

Este proyecto demuestra capacidad técnica y precisión financiera. Si su organización requiere:

* **Desarrollo de Web Applications a la medida.**
* **Arquitectura de sistemas SaaS (Software as a Service).**
* **Sincronización de sistemas legados a plataformas modernas.**

Contácteme vía LinkedIn para transformar sus requerimientos en soluciones digitales de vanguardia.

---
