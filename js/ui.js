// js/ui.js
document.getElementById('btnCalcular').addEventListener('click', () => {
    const monto = parseFloat(document.getElementById('monto').value);
    const tasa = parseFloat(document.getElementById('tasa').value);
    const periodos = parseInt(document.getElementById('periodos').value);
    const tipoTasa = document.getElementById('tipoTasa').value;

    if (!monto || !tasa || !periodos) {
        alert("Por favor complete todos los campos requeridos.");
        return;
    }

    // 1. Obtener tasa periódica quincenal
    const tasaQuincenal = FinancialLogic.obtenerTasaPorPeriodo(tasa, tipoTasa);

    // 2. Calcular cuota y totales
    const resultados = FinancialLogic.calcularCuotaFrances(monto, tasaQuincenal, periodos);

    // 3. Renderizar resultados en pantalla
    const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' });
    
    document.getElementById('resCuota').innerText = formatter.format(resultados.cuota);
    document.getElementById('resInteres').innerText = formatter.format(resultados.totalInteres);
    document.getElementById('resTotal').innerText = formatter.format(resultados.totalPagado);

    // 4. Generar y Renderizar Tabla
    const dataTabla = FinancialLogic.generarTabla(monto, resultados.cuota, tasaQuincenal, periodos);
    const tbody = document.querySelector('#tablaAmortizacion tbody');
    tbody.innerHTML = '';

    dataTabla.forEach(fila => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${fila.numero}</td>
            <td>${formatter.format(fila.saldoInicial)}</td>
            <td>${formatter.format(fila.interes)}</td>
            <td>${formatter.format(fila.capital)}</td>
            <td>${formatter.format(fila.cuota)}</td>
            <td>${formatter.format(fila.saldoFinal)}</td>
        `;
        tbody.appendChild(tr);
    });
});