// Calculadora de Préstamos - js/calculator.js
document.addEventListener("DOMContentLoaded", () => {
  const loanForm = document.getElementById("loan-form");
  const promoBanner = document.getElementById("promo-banner");
  const closePromo = document.getElementById("close-promo");

  // 1. Banner publicitario
  setTimeout(() => {
    promoBanner.classList.add("active");
  }, 2000);

  closePromo.addEventListener("click", () => {
    promoBanner.classList.remove("active");
  });

  // 2. Lógica del Calculador
  loanForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Captura de datos
    const interesMensualPct = parseFloat(document.getElementById("interesMensual").value);
    const saldoTotal = parseFloat(document.getElementById("saldoTotal").value);
    const periodos = parseInt(document.getElementById("periodos").value);

    // Validación
    if ([interesMensualPct, saldoTotal, periodos].some((val) => isNaN(val) || val <= 0)) {
      alert("Por favor, ingrese valores válidos.");
      return;
    }

    // --- CONFIGURACIÓN DE FORMATO ---
    const numFormat = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    });

    // --- LÓGICA FINANCIERA (Sincronizada con Sistema Real) ---
    
    // Cálculo de cuota interna con precisión decimal total
    const cuotaInterna = saldoTotal / periodos;

    const tasaMensualDecimal = interesMensualPct / 100;

    // Tasa Quincenal Equivalente (Fórmula de Interés Compuesto)
    const tasaQuincenal = Math.pow(1 + tasaMensualDecimal, 1 / 2) - 1;

    // Factor Francés para Valor Presente
    const factorFrances = (1 - Math.pow(1 + tasaQuincenal, -periodos)) / tasaQuincenal;

    // Capital resultante basado en la cuota exacta calculada
    const capitalCalculado = cuotaInterna * factorFrances;

    // --- RENDERIZADO DE RESULTADOS ---
    
    // Mostrar la cuota calculada informativamente
    const cuotaDisplay = document.getElementById("cuota-display");
    const resCuota = document.getElementById("resCuota");
    resCuota.textContent = numFormat.format(cuotaInterna);
    cuotaDisplay.classList.remove("hidden");

    // Mostrar Capital y Tasa
    document.getElementById("resCapital").textContent = numFormat.format(capitalCalculado);
    document.getElementById("resTasa").textContent = (tasaQuincenal * 100).toFixed(4) + "%";

    const resultsPanel = document.getElementById("results");
    resultsPanel.classList.remove("hidden");
  });

  // 3. Lógica del Botón Copiar
  const btnCopiar = document.getElementById("btnCopiar");
  btnCopiar.addEventListener("click", () => {
    const montoTexto = document.getElementById("resCapital").textContent;
    const soloMonto = montoTexto.replace(/[^0-9.]/g, "");

    navigator.clipboard.writeText(soloMonto).then(() => {
      const icono = btnCopiar.querySelector("i");
      btnCopiar.classList.add("copied");
      icono.classList.replace("fa-copy", "fa-check");

      setTimeout(() => {
        btnCopiar.classList.remove("copied");
        icono.classList.replace("fa-check", "fa-copy");
      }, 2000);
    });
  });
});