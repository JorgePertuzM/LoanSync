# LoanSync Pro | Calculadora de Valor Presente Financiero

**LoanSync Pro** es una herramienta web de alta precisión diseñada para la sincronización de capital y amortización bajo el **Sistema Francés**. Esta aplicación replica fielmente la lógica de cálculo de sistemas de gestión bancaria y cooperativa, permitiendo obtener el Valor Presente (VP) de un préstamo basándose en tasas efectivas compuestas y automatización de flujos.

---

## Estructura del Proyecto

El proyecto sigue una arquitectura Frontend limpia y profesional, optimizada para rendimiento y claridad:

```bash
    loansync-calc/
    ├── index.html          # Interfaz de usuario y dashboard de cálculo
    ├── soporte.html        # Centro de Soporte y Manual Técnico interactivo
    ├── css/
    │   ├── style.css       # Estilos globales y componentes de UI
    │   └── support.css     # Estilos específicos para la documentación técnica
    └── js/
        └── calculator.js   # Algoritmos financieros y control de portapapeles

```

## Tecnologías Utilizadas

* **HTML5 & CSS3**: Maquetación profesional con tipografía 'Inter' y diseño responsive basado en variables.
* **JavaScript (ES6+)**: Lógica financiera pura (Vanilla JS) sin dependencias externas para garantizar integridad de datos.
* **Font Awesome**: Iconografía técnica para una experiencia de usuario (UX) intuitiva.
* **Intl.NumberFormat API**: Formateo dinámico de moneda (USD/Local) con precisión decimal.

## Lógica y Metodología Financiera

**LoanSync Pro** elimina el error humano mediante la automatización de variables. A diferencia de calculadoras básicas, este sistema implementa:

### 1. Sincronización Automática de Cuota

El sistema calcula internamente la cuota periódica dividiendo el saldo total entre los periodos restantes (), asegurando que el flujo de caja sea consistente con el saldo proyectado.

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
