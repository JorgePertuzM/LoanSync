// js/logic.js
/**
 * REPLICA DE LÓGICA VBA - LoanSync Pro
 * Basado en el Sistema Legado Access 2021
 */

const FinancialLogic = {
    // Replica de ObtenerTasaPorPeriodo
    obtenerTasaPorPeriodo(tasaEfectiva, tipoTasa) {
        let n = 0;
        const tipo = tipoTasa.toUpperCase();

        if (tipo.includes("EA")) n = 24;
        else if (tipo.includes("ES")) n = 12;
        else if (tipo.includes("ET")) n = 8;
        else if (tipo.includes("EM")) n = 2;
        else if (tipo.includes("EQ")) return tasaEfectiva; // Ya es quincenal
        else return 0;

        const tasaDecimal = tasaEfectiva / 100;
        // Fórmula: ((1 + tasaBase)^(1/n) - 1) * 100
        return (Math.pow(1 + tasaDecimal, 1 / n) - 1) * 100;
    },

    // Replica de CalcularCuotaFrances_TasaEfectiva
    calcularCuotaFrances(monto, tasaPeriodicaPct, periodos) {
        const r = tasaPeriodicaPct / 100;
        // Fórmula Francesa: cuota = monto * (r * (1 + r)^n) / ((1 + r)^n - 1)
        const cuota = monto * (r * Math.pow(1 + r, periodos)) / (Math.pow(1 + r, periodos) - 1);
        
        const totalPagado = cuota * periodos;
        const totalInteres = totalPagado - monto;

        return {
            cuota: cuota,
            totalPagado: totalPagado,
            totalInteres: totalInteres,
            tasaPeriodica: tasaPeriodicaPct
        };
    },

    // Generador de Tabla de Amortización (Replica de GenerarAmortizacionPrestamo)
    generarTabla(monto, cuota, tasaPeriodicaPct, periodos) {
        let saldoInicial = monto;
        const tasaDecimal = tasaPeriodicaPct / 100;
        const tabla = [];

        for (let i = 1; i <= periodos; i++) {
            const interes = Number((saldoInicial * tasaDecimal).toFixed(2));
            const capital = Number((cuota - interes).toFixed(2));
            const saldoFinal = Math.max(0, Number((saldoInicial - capital).toFixed(2)));

            tabla.push({
                numero: i,
                saldoInicial: saldoInicial,
                interes: interes,
                capital: capital,
                cuota: cuota,
                saldoFinal: saldoFinal
            });
            saldoInicial = saldoFinal;
        }
        return tabla;
    }
};