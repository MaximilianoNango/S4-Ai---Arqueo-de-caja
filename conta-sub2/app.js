// Clave para el almacenamiento local
const STORAGE_KEYS = {
    CATALOGO: 'catalogoCuentas',
    SALDOS: 'saldosCuentas',
    TRANSACCIONES: 'transaccionesContables',
    ESTADO_RESULTADOS: 'estadoResultadosDragGlamour'
};

const STORAGE_KEYS_ARQUEO = {
    ARQUEOS: 'arqueosCaja',
    CONFIG_DENOMINACIONES: 'configDenominaciones'
};

// Variables globales
let catalogoCuentas = [];
let saldosCuentas = {};
let transacciones = [];
let arqueosCaja = [];
let configDenominaciones = [];

// Función para cargar datos del almacenamiento local - MODIFICADA
function cargarDatos() {
    // Catálogo de Cuentas (actualizado con Gastos generales)
    const catalogoGuardado = localStorage.getItem(STORAGE_KEYS.CATALOGO);
    catalogoCuentas = catalogoGuardado ? JSON.parse(catalogoGuardado) : [
        { cuenta: 'Caja', tipo: 'Activo' },
        { cuenta: 'Banco', tipo: 'Activo' },
        { cuenta: 'Mercancía, Inventario', tipo: 'Activo' },
        { cuenta: 'Terreno', tipo: 'Activo' },
        { cuenta: 'Edificio', tipo: 'Activo' },
        { cuenta: 'Mobiliario', tipo: 'Activo' },
        { cuenta: 'Equipo de cómputo', tipo: 'Activo' },
        { cuenta: 'Equipo de entrega y reparto', tipo: 'Activo' },
        { cuenta: 'Equipo de transporte', tipo: 'Activo' },
        { cuenta: 'Gastos de instalación', tipo: 'Activo' },
        { cuenta: 'IVA acreditable', tipo: 'Activo' },
        { cuenta: 'IVA por acreditar', tipo: 'Activo' },
        { cuenta: 'Papelería y utiles', tipo: 'Activo' },
        { cuenta: 'Rentas pagadas por anticipado', tipo: 'Activo' },
        { cuenta: 'Clientes', tipo: 'Activo' },
        { cuenta: 'Documentos por pagar', tipo: 'Pasivo' },
        { cuenta: 'Acreedores', tipo: 'Pasivo' },
        { cuenta: 'Anticipo de clientes', tipo: 'Pasivo' },
        { cuenta: 'IVA trasladado', tipo: 'Pasivo' },
        { cuenta: 'IVA por trasladar', tipo: 'Pasivo' },
        { cuenta: 'Proveedores', tipo: 'Pasivo' },
        { cuenta: 'Capital social', tipo: 'Capital Contable' },
        { cuenta: 'Compras', tipo: 'Gasto' },
        { cuenta: 'Ventas', tipo: 'Ingreso' },
        { cuenta: 'Gastos de venta', tipo: 'Gasto' },
        { cuenta: 'Gastos de admon', tipo: 'Gasto' },
        { cuenta: 'Gastos generales', tipo: 'Gasto' }, // NUEVA CUENTA AGREGADA <3
        { cuenta: 'Dep. Acum. Edificio', tipo: 'Activo' },
        { cuenta: 'Dep. Acum. Eq. Transporte', tipo: 'Activo' },
        { cuenta: 'Dep. Acum. Eq. Cómputo', tipo: 'Activo' },
        { cuenta: 'Dep. Acum. Mobiliario y Eq. Admon.', tipo: 'Activo' },
        { cuenta: 'Dep. Acum. Eq. Entrega y Reparto', tipo: 'Activo' },
        { cuenta: 'Dep. Acum. Gastos de instalación', tipo: 'Activo' }
    ];

    // GARANTIZAR que "Gastos generales" esté presente - NUEVO CÓDIGO
    const tieneGastosGenerales = catalogoCuentas.some(c => c.cuenta === 'Gastos generales');
    if (!tieneGastosGenerales) {
        catalogoCuentas.push({ cuenta: 'Gastos generales', tipo: 'Gasto' });
        console.log('🔧 Gastos generales agregado forzadamente al catálogo');
    }

    // Saldos (iniciar en 0)
    const saldosGuardados = localStorage.getItem(STORAGE_KEYS.SALDOS);
    saldosCuentas = saldosGuardados ? JSON.parse(saldosGuardados) : {};
    
    // Inicializar todas las cuentas en 0 si no existen
    catalogoCuentas.forEach(cuenta => {
        if (saldosCuentas[cuenta.cuenta] === undefined) {
            saldosCuentas[cuenta.cuenta] = 0;
        }
    });

    // Transacciones (iniciar vacío)
    const transaccionesGuardadas = localStorage.getItem(STORAGE_KEYS.TRANSACCIONES);
    transacciones = transaccionesGuardadas ? JSON.parse(transaccionesGuardadas) : [];
}

// Función para cargar datos de arqueo
function cargarDatosArqueo() {
    const arqueosGuardados = localStorage.getItem(STORAGE_KEYS_ARQUEO.ARQUEOS);
    arqueosCaja = arqueosGuardados ? JSON.parse(arqueosGuardados) : [];
    
    const configGuardada = localStorage.getItem(STORAGE_KEYS_ARQUEO.CONFIG_DENOMINACIONES);
    configDenominaciones = configGuardada ? JSON.parse(configGuardada) : [
        // BILLETES
        { denominacion: 1000, tipo: 'billete', descripcion: 'Billete $1,000' },
        { denominacion: 500, tipo: 'billete', descripcion: 'Billete $500' },
        { denominacion: 200, tipo: 'billete', descripcion: 'Billete $200' },
        { denominacion: 100, tipo: 'billete', descripcion: 'Billete $100' },
        { denominacion: 50, tipo: 'billete', descripcion: 'Billete $50' },
        { denominacion: 20, tipo: 'billete', descripcion: 'Billete $20' },
        
        // MONEDAS - PESOS
        { denominacion: 10, tipo: 'moneda', descripcion: 'Moneda $10' },
        { denominacion: 5, tipo: 'moneda', descripcion: 'Moneda $5' },
        { denominacion: 2, tipo: 'moneda', descripcion: 'Moneda $2' },
        { denominacion: 1, tipo: 'moneda', descripcion: 'Moneda $1' },
        
        // MONEDAS - CENTAVOS
        { denominacion: 0.50, tipo: 'moneda', descripcion: 'Moneda $0.50' },
        { denominacion: 0.20, tipo: 'moneda', descripcion: 'Moneda $0.20' },
        { denominacion: 0.10, tipo: 'moneda', descripcion: 'Moneda $0.10' },
        { denominacion: 0.05, tipo: 'moneda', descripcion: 'Moneda $0.05' },
        { denominacion: 0.01, tipo: 'moneda', descripcion: 'Moneda $0.01' }
    ];
}

// Función para resetear completamente los datos
function resetearDatos() {
    if (confirm('¿Estás seguro de que quieres resetear TODOS los datos? Se perderá toda la información y se iniciará desde cero.')) {
        // Eliminar todos los datos del localStorage
        localStorage.removeItem(STORAGE_KEYS.SALDOS);
        localStorage.removeItem(STORAGE_KEYS.TRANSACCIONES);
        localStorage.removeItem(STORAGE_KEYS.CATALOGO);
        localStorage.removeItem(STORAGE_KEYS.ESTADO_RESULTADOS);
        localStorage.removeItem(STORAGE_KEYS_ARQUEO.ARQUEOS);
        localStorage.removeItem(STORAGE_KEYS_ARQUEO.CONFIG_DENOMINACIONES);
        
        // Recargar la página para reiniciar todo
        alert('✅ Todos los datos han sido reseteados. La página se recargará.');
        location.reload();
    }
}

// Función para resetear solo transacciones (más suave)
function resetearTransacciones() {
    if (confirm('¿Resetear solo las transacciones? Los saldos volverán a 0 pero se mantendrá el catálogo de cuentas.')) {
        // Reiniciar transacciones
        transacciones = [];
        
        // Reiniciar saldos a 0
        Object.keys(saldosCuentas).forEach(cuenta => {
            saldosCuentas[cuenta] = 0;
        });
        
        // Guardar cambios
        guardarDatos();
        
        // Actualizar interfaz
        renderBalance();
        renderHistory();
        
        alert('✅ Transacciones y saldos reseteados a 0');
    }
}

// Función para guardar datos en el almacenamiento local
function guardarDatos() {
    localStorage.setItem(STORAGE_KEYS.CATALOGO, JSON.stringify(catalogoCuentas));
    localStorage.setItem(STORAGE_KEYS.SALDOS, JSON.stringify(saldosCuentas));
    localStorage.setItem(STORAGE_KEYS.TRANSACCIONES, JSON.stringify(transacciones));
    
    // Actualizar estadísticas del footer
    actualizarEstadisticasFooter();
    
    // Mostrar indicador de guardado
    mostrarIndicadorGuardado();
}

// Función para guardar datos de arqueo
function guardarDatosArqueo() {
    localStorage.setItem(STORAGE_KEYS_ARQUEO.ARQUEOS, JSON.stringify(arqueosCaja));
    localStorage.setItem(STORAGE_KEYS_ARQUEO.CONFIG_DENOMINACIONES, JSON.stringify(configDenominaciones));
}

// Función para mostrar indicador de guardado
function mostrarIndicadorGuardado() {
    const indicator = document.getElementById('save-indicator');
    if (indicator) {
        indicator.classList.add('show');
        setTimeout(() => {
            indicator.classList.remove('show');
        }, 3000);
    }
}

// Función para actualizar estadísticas del footer
function actualizarEstadisticasFooter() {
    const footerTransactions = document.getElementById('footer-transactions');
    const footerAccounts = document.getElementById('footer-accounts');
    const footerBalance = document.getElementById('footer-balance');
    
    if (footerTransactions) {
        footerTransactions.textContent = transacciones.length;
    }
    if (footerAccounts) {
        footerAccounts.textContent = catalogoCuentas.length;
    }
    if (footerBalance) {
        const totalActivo = calcularTotalActivo();
        footerBalance.textContent = `$${formatNumber(totalActivo)}`;
    }
    
    // Actualizar contador de transacciones
    const transactionsCount = document.getElementById('transactions-count');
    if (transactionsCount) {
        transactionsCount.textContent = transacciones.length;
    }
}

// Función para exportar datos
function exportarDatos() {
    const datos = {
        catalogoCuentas,
        saldosCuentas,
        transacciones,
        arqueosCaja,
        fechaExportacion: new Date().toISOString(),
        totalTransacciones: transacciones.length,
        totalCuentas: catalogoCuentas.length,
        totalArqueos: arqueosCaja.length,
        version: '1.0'
    };
    
    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_drag_glamour_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert(`✅ Datos exportados correctamente\n📊 Transacciones: ${transacciones.length}\n🏦 Cuentas: ${catalogoCuentas.length}\n💰 Arqueos: ${arqueosCaja.length}`);
}

// Función para importar datos
function importarDatos() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const datos = JSON.parse(event.target.result);
                
                if (datos.catalogoCuentas && datos.saldosCuentas && datos.transacciones) {
                    if (confirm(`¿Importar estos datos?\n📊 Transacciones: ${datos.transacciones.length}\n🏦 Cuentas: ${datos.catalogoCuentas.length}\n💰 Arqueos: ${datos.arqueosCaja ? datos.arqueosCaja.length : 0}\n\nSe sobrescribirán los datos actuales.`)) {
                        // Actualizar variables globales
                        catalogoCuentas.length = 0;
                        catalogoCuentas.push(...datos.catalogoCuentas);
                        
                        Object.keys(saldosCuentas).forEach(key => delete saldosCuentas[key]);
                        Object.assign(saldosCuentas, datos.saldosCuentas);
                        
                        transacciones.length = 0;
                        transacciones.push(...datos.transacciones);
                        
                        // Importar arqueos si existen
                        if (datos.arqueosCaja) {
                            arqueosCaja.length = 0;
                            arqueosCaja.push(...datos.arqueosCaja);
                        }
                        
                        // Guardar en localStorage
                        guardarDatos();
                        guardarDatosArqueo();
                        
                        // Actualizar la interfaz
                        renderSelectOptions();
                        renderHistory();
                        
                        alert('✅ Datos importados correctamente');
                    }
                } else {
                    alert('❌ El archivo no tiene el formato correcto');
                }
            } catch (error) {
                alert('❌ Error al importar el archivo: ' + error.message);
            }
        };
        reader.readAsText(file);
    };
    
    input.click();
}

// Función de ayuda para formatear números CON 3 DECIMALES
function formatNumber(num) {
    if (num === 0) {
        return '0.000';
    }
    if (Math.abs(num) < 0.001) {
        return '0.000';
    }
    // Para números enteros, mostrar con 3 decimales en cero
    if (Number.isInteger(num)) {
        return num.toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + '.000';
    }
    // Para números con decimales, mostrar exactamente 3 decimales
    const fixedNum = num.toFixed(3);
    const parts = fixedNum.split('.');
    const integerPart = parseInt(parts[0]).toLocaleString('es-MX');
    return `${integerPart}.${parts[1]}`;
}

// Función de ayuda para encontrar una cuenta por su nombre
function findAccountByName(name) {
    for (const item of catalogoCuentas) {
        if (item.cuenta === name) {
            return item;
        }
    }
    return null;
}

// Calcular total activo
function calcularTotalActivo() {
    return catalogoCuentas
        .filter(c => c.tipo === 'Activo')
        .reduce((sum, item) => sum + (saldosCuentas[item.cuenta] || 0), 0);
}

// FUNCIÓN MEJORADA PARA RENDERIZAR SELECTOR - CON DEBUG
function renderSelectOptions() {
    const select = document.getElementById('cuenta');
    if (!select) {
        console.error('❌ No se encontró el elemento select con id "cuenta"');
        return;
    }
    
    // Guardar selección actual
    const currentSelection = select.value;
    
    select.innerHTML = '<option value="">Seleccione una cuenta</option>';
    
    // Agrupar cuentas por tipo
    const cuentasPorTipo = {};
    catalogoCuentas.forEach(item => {
        if (!cuentasPorTipo[item.tipo]) {
            cuentasPorTipo[item.tipo] = [];
        }
        cuentasPorTipo[item.tipo].push(item);
    });
    
    // DEBUG: Verificar cuentas disponibles
    console.log('🔍 Cuentas disponibles por tipo:', cuentasPorTipo);
    
    // Ordenar tipos
    const tiposOrdenados = ['Activo', 'Pasivo', 'Capital Contable', 'Ingreso', 'Gasto'];
    
    tiposOrdenados.forEach(tipo => {
        if (cuentasPorTipo[tipo]) {
            const optgroup = document.createElement('optgroup');
            optgroup.label = `${tipo}`;
            
            cuentasPorTipo[tipo].forEach(item => {
                const option = document.createElement('option');
                option.value = item.cuenta.trim();
                option.textContent = `${item.cuenta}`;
                optgroup.appendChild(option);
            });
            
            select.appendChild(optgroup);
        }
    });
    
    // DEBUG: Verificar si Gastos generales está en las opciones
    const opcionesGastosGenerales = Array.from(select.options).filter(opt => opt.value === 'Gastos generales');
    if (opcionesGastosGenerales.length > 0) {
        console.log('✅ Gastos generales encontrado en las opciones del selector');
    } else {
        console.error('❌ Gastos generales NO encontrado en las opciones del selector');
        // Forzar agregar Gastos generales si no está
        const option = document.createElement('option');
        option.value = 'Gastos generales';
        option.textContent = 'Gastos generales';
        select.appendChild(option);
        console.log('🔧 Gastos generales agregado manualmente al selector');
    }
    
    // Restaurar selección si existe
    if (currentSelection && findAccountByName(currentSelection)) {
        select.value = currentSelection;
    }
    
    console.log('🎯 Selector de cuentas renderizado correctamente');
}

function renderBalance() {
    // Esta función se mantiene para compatibilidad pero no se usa en el nuevo diseño
    console.log('Balance actualizado');
}

function renderHistory() {
    const historyBody = document.getElementById('history-body');
    if (!historyBody) return;
    
    historyBody.innerHTML = '';
    
    if (transacciones.length === 0) {
        historyBody.innerHTML = `
            <div class="empty-state">
                <span class="icon">📊</span>
                <h4>No hay transacciones registradas</h4>
                <p>Comience agregando una transacción</p>
            </div>`;
        return;
    }
    
    // Mostrar últimas transacciones primero
    const transaccionesReversa = [...transacciones].reverse();
    
    transaccionesReversa.forEach((tx, reverseIndex) => {
        // Calcular el índice original (ya que estamos mostrando en reversa)
        const originalIndex = transacciones.length - 1 - reverseIndex;
        
        const transactionItem = document.createElement('div');
        transactionItem.classList.add('transaction-item');
        
        transactionItem.innerHTML = `
            <div class="transaction-header">
                <span class="transaction-date">${tx.fecha}</span>
                <span class="transaction-type">${tx.cuenta}</span>
            </div>
            <div class="transaction-concept">${tx.concepto || 'Sin concepto'}</div>
            <div class="transaction-amounts">
                <span class="amount-debit">${tx.cargo > 0 ? `Cargo: $${formatNumber(tx.cargo)}` : ''}</span>
                <span class="amount-credit">${tx.abono > 0 ? `Abono: $${formatNumber(tx.abono)}` : ''}</span>
            </div>
            <div class="transaction-actions">
                <button class="edit-btn" onclick="habilitarEdicionTransaccion(${originalIndex})" title="Editar transacción">
                    <span>✏️ Editar</span>
                </button>
            </div>
        `;
        
        historyBody.appendChild(transactionItem);
    });
}

// FUNCIONES PARA EDITAR TRANSACCIONES

function habilitarEdicionTransaccion(index) {
    const tx = transacciones[index];
    
    // Crear formulario de edición
    const editForm = document.createElement('div');
    editForm.classList.add('edit-transaction-form');
    editForm.innerHTML = `
        <div class="edit-form-header">
            <h4>✏️ Editar Transacción</h4>
            <button class="close-edit-btn" onclick="cancelarEdicion()">×</button>
        </div>
        <form id="edit-transaction-form" class="aesthetic-form">
            <input type="hidden" id="edit-index" value="${index}">
            
            <div class="form-row">
                <div class="form-group">
                    <label for="edit-fecha">📅 Fecha</label>
                    <input type="date" id="edit-fecha" class="aesthetic-input" value="${tx.fecha}" required>
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="edit-concepto">💭 Concepto</label>
                    <input type="text" id="edit-concepto" class="aesthetic-input" value="${tx.concepto || ''}" placeholder="Descripción de la transacción..." required>
                </div>
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="edit-cuenta">🏦 Tipo de Transacción</label>
                    <select id="edit-cuenta" class="aesthetic-select" required>
                        <option value="">Seleccione una cuenta</option>
                    </select>
                </div>
            </div>

            <div class="form-row double">
                <div class="form-group">
                    <label for="edit-cargo">💵 Cargo</label>
                    <input type="number" id="edit-cargo" class="aesthetic-input" step="0.001" min="0" value="${tx.cargo}" placeholder="0.000">
                </div>
                <div class="form-group">
                    <label for="edit-abono">📝 Abono</label>
                    <input type="number" id="edit-abono" class="aesthetic-input" step="0.001" min="0" value="${tx.abono}" placeholder="0.000">
                </div>
            </div>

            <div class="form-actions">
                <button type="button" class="action-btn danger" onclick="cancelarEdicion()">
                    <span>❌ Cancelar</span>
                </button>
                <button type="button" class="action-btn secondary" onclick="eliminarTransaccion(${index})">
                    <span>🗑️ Eliminar</span>
                </button>
                <button type="submit" class="aesthetic-btn">
                    <span>💾 Guardar Cambios</span>
                </button>
            </div>
        </form>
    `;
    
    // Agregar el formulario al body
    document.body.appendChild(editForm);
    
    // Llenar el select de cuentas
    setTimeout(() => {
        const select = document.getElementById('edit-cuenta');
        if (select) {
            // Guardar selección actual
            const currentSelection = tx.cuenta;
            
            select.innerHTML = '<option value="">Seleccione una cuenta</option>';
            
            // Agrupar cuentas por tipo (mismo código que renderSelectOptions)
            const cuentasPorTipo = {};
            catalogoCuentas.forEach(item => {
                if (!cuentasPorTipo[item.tipo]) {
                    cuentasPorTipo[item.tipo] = [];
                }
                cuentasPorTipo[item.tipo].push(item);
            });
            
            const tiposOrdenados = ['Activo', 'Pasivo', 'Capital Contable', 'Ingreso', 'Gasto'];
            
            tiposOrdenados.forEach(tipo => {
                if (cuentasPorTipo[tipo]) {
                    const optgroup = document.createElement('optgroup');
                    optgroup.label = `${tipo}`;
                    
                    cuentasPorTipo[tipo].forEach(item => {
                        const option = document.createElement('option');
                        option.value = item.cuenta.trim();
                        option.textContent = `${item.cuenta}`;
                        if (item.cuenta === currentSelection) {
                            option.selected = true;
                        }
                        optgroup.appendChild(option);
                    });
                    
                    select.appendChild(optgroup);
                }
            });
        }
    }, 100);
    
    // Configurar el formulario de edición
    const editFormElement = document.getElementById('edit-transaction-form');
    if (editFormElement) {
        editFormElement.addEventListener('submit', (e) => {
            e.preventDefault();
            guardarEdicionTransaccion();
        });
    }
}

function guardarEdicionTransaccion() {
    const index = parseInt(document.getElementById('edit-index').value);
    const fecha = document.getElementById('edit-fecha').value;
    const cuenta = document.getElementById('edit-cuenta').value;
    const cargo = parseFloat(document.getElementById('edit-cargo').value) || 0;
    const abono = parseFloat(document.getElementById('edit-abono').value) || 0;
    const concepto = document.getElementById('edit-concepto').value.trim() || 'Sin concepto';

    // Validaciones
    if (!fecha) {
        alert('❌ Por favor seleccione una fecha');
        return;
    }
    
    if (!cuenta) {
        alert('❌ Por favor seleccione una cuenta');
        return;
    }
    
    if (cargo <= 0 && abono <= 0) {
        alert('❌ Debe ingresar un cargo o un abono');
        return;
    }
    
    if (cargo > 0 && abono > 0) {
        alert('❌ No puede ingresar cargo y abono simultáneamente');
        return;
    }

    // Obtener la transacción original para revertir cambios en saldos
    const txOriginal = transacciones[index];
    const cuentaOriginal = txOriginal.cuenta;
    const cargoOriginal = txOriginal.cargo;
    const abonoOriginal = txOriginal.abono;

    // Revertir el impacto de la transacción original en los saldos
    const cuentaDataOriginal = findAccountByName(cuentaOriginal);
    if (cuentaDataOriginal) {
        const tipoCuentaOriginal = cuentaDataOriginal.tipo;
        if (tipoCuentaOriginal === 'Activo' || tipoCuentaOriginal === 'Gasto') {
            saldosCuentas[cuentaOriginal] = (saldosCuentas[cuentaOriginal] || 0) - (cargoOriginal - abonoOriginal);
        } else if (tipoCuentaOriginal === 'Pasivo' || tipoCuentaOriginal === 'Capital Contable' || tipoCuentaOriginal === 'Ingreso') {
            saldosCuentas[cuentaOriginal] = (saldosCuentas[cuentaOriginal] || 0) - (abonoOriginal - cargoOriginal);
        }
    }

    // Aplicar la transacción editada
    const cuentaData = findAccountByName(cuenta);
    if (!cuentaData) {
        alert('❌ Cuenta no encontrada en el catálogo');
        return;
    }

    const tipoCuenta = cuentaData.tipo;

    // Actualizar saldo con los nuevos valores
    if (tipoCuenta === 'Activo' || tipoCuenta === 'Gasto') {
        saldosCuentas[cuenta] = (saldosCuentas[cuenta] || 0) + (cargo - abono);
    } else if (tipoCuenta === 'Pasivo' || tipoCuenta === 'Capital Contable' || tipoCuenta === 'Ingreso') {
        saldosCuentas[cuenta] = (saldosCuentas[cuenta] || 0) + (abono - cargo);
    }

    // Actualizar la transacción
    transacciones[index] = { fecha, cuenta, cargo, abono, concepto };

    // Guardar y actualizar
    guardarDatos();
    renderHistory();

    // Cerrar el formulario de edición
    cancelarEdicion();

    // Mostrar confirmación
    alert(`✅ Transacción editada correctamente\n📝 ${concepto}\n💰 ${cuenta}: $${formatNumber(cargo > 0 ? cargo : abono)}`);
}

function eliminarTransaccion(index) {
    if (!confirm('¿Estás seguro de que quieres eliminar esta transacción? Esta acción no se puede deshacer.')) {
        return;
    }

    const tx = transacciones[index];
    
    // Revertir el impacto en los saldos
    const cuentaData = findAccountByName(tx.cuenta);
    if (cuentaData) {
        const tipoCuenta = cuentaData.tipo;
        if (tipoCuenta === 'Activo' || tipoCuenta === 'Gasto') {
            saldosCuentas[tx.cuenta] = (saldosCuentas[tx.cuenta] || 0) - (tx.cargo - tx.abono);
        } else if (tipoCuenta === 'Pasivo' || tipoCuenta === 'Capital Contable' || tipoCuenta === 'Ingreso') {
            saldosCuentas[tx.cuenta] = (saldosCuentas[tx.cuenta] || 0) - (tx.abono - tx.cargo);
        }
    }

    // Eliminar la transacción
    transacciones.splice(index, 1);

    // Guardar y actualizar
    guardarDatos();
    renderHistory();

    // Cerrar el formulario de edición si está abierto
    cancelarEdicion();

    // Mostrar confirmación
    alert('✅ Transacción eliminada correctamente');
}

function cancelarEdicion() {
    const editForm = document.querySelector('.edit-transaction-form');
    if (editForm) {
        editForm.remove();
    }
}

// FUNCIONES PARA REPORTES FINANCIEROS - CORREGIDAS

function calcularMovDebe(cuentaNombre) {
    return transacciones
        .filter(tx => tx.cuenta === cuentaNombre)
        .reduce((sum, tx) => sum + tx.cargo, 0);
}

function calcularMovHaber(cuentaNombre) {
    return transacciones
        .filter(tx => tx.cuenta === cuentaNombre)
        .reduce((sum, tx) => sum + tx.abono, 0);
}

// FUNCIÓN MEJORADA PARA BALANZA DE COMPROBACIÓN
function generarBalanzaComprobacion() {
    const container = document.getElementById('report-container-balanza') || document.getElementById('report-container');
    let html = `
        <div class="report-container">
            <div class="report-header">
                <h3>📊 Balanza de Comprobación</h3>
                <div class="report-meta">Generado el ${new Date().toLocaleDateString()}</div>
            </div>
            <div class="table-container">
                <table class="report-table">
                    <thead>
                        <tr>
                            <th>Cuenta</th>
                            <th class="text-right">Mov. Debe</th>
                            <th class="text-right">Mov. Haber</th>
                            <th class="text-right">Saldo Deudor</th>
                            <th class="text-right">Saldo Acreedor</th>
                        </tr>
                    </thead>
                    <tbody>`;
    
    let totalDebe = 0;
    let totalHaber = 0;
    let totalSaldoDeudor = 0;
    let totalSaldoAcreedor = 0;
    
    catalogoCuentas.forEach(cuenta => {
        const movDebe = calcularMovDebe(cuenta.cuenta);
        const movHaber = calcularMovHaber(cuenta.cuenta);
        
        // CÁLCULO CORREGIDO: Los saldos se calculan según el tipo de cuenta
        let saldoDeudor = 0;
        let saldoAcreedor = 0;
        
        if (['Activo', 'Gasto'].includes(cuenta.tipo)) {
            // Para Activos y Gastos: saldo normal es deudor
            saldoDeudor = Math.max(movDebe - movHaber, 0);
            saldoAcreedor = Math.max(movHaber - movDebe, 0);
        } else {
            // Para Pasivos, Capital e Ingresos: saldo normal es acreedor
            saldoAcreedor = Math.max(movHaber - movDebe, 0);
            saldoDeudor = Math.max(movDebe - movHaber, 0);
        }
        
        // Mostrar todas las cuentas que tengan movimientos o saldo
        if (movDebe > 0 || movHaber > 0 || saldoDeudor > 0 || saldoAcreedor > 0) {
            html += `<tr>
                        <td><strong>${cuenta.cuenta}</strong><br><small>${cuenta.tipo}</small></td>
                        <td class="text-right">${movDebe > 0 ? `$${formatNumber(movDebe)}` : ''}</td>
                        <td class="text-right">${movHaber > 0 ? `$${formatNumber(movHaber)}` : ''}</td>
                        <td class="text-right">${saldoDeudor > 0 ? `$${formatNumber(saldoDeudor)}` : ''}</td>
                        <td class="text-right">${saldoAcreedor > 0 ? `$${formatNumber(saldoAcreedor)}` : ''}</td>
                    </tr>`;
                    
            totalDebe += movDebe;
            totalHaber += movHaber;
            totalSaldoDeudor += saldoDeudor;
            totalSaldoAcreedor += saldoAcreedor;
        }
    });
    
    // Verificar si cuadra con tolerancia para decimales
    const cuadraMovimientos = Math.abs(totalDebe - totalHaber) < 0.001;
    const cuadraSaldos = Math.abs(totalSaldoDeudor - totalSaldoAcreedor) < 0.001;
    
    html += `<tr class="total-row">
                <td><strong>TOTALES</strong></td>
                <td class="text-right"><strong>$${formatNumber(totalDebe)}</strong></td>
                <td class="text-right"><strong>$${formatNumber(totalHaber)}</strong></td>
                <td class="text-right"><strong>$${formatNumber(totalSaldoDeudor)}</strong></td>
                <td class="text-right"><strong>$${formatNumber(totalSaldoAcreedor)}</strong></td>
            </tr>
            </tbody></table></div>`;
    
    // Mensaje de estado detallado
    const diferenciaMovimientos = totalDebe - totalHaber;
    const diferenciaSaldos = totalSaldoDeudor - totalSaldoAcreedor;
    
    html += `<div class="report-status" style="margin-top: 1rem; padding: 1rem; border-radius: 8px; background: ${cuadraMovimientos && cuadraSaldos ? '#d4edda' : '#f8d7da'}; color: ${cuadraMovimientos && cuadraSaldos ? '#155724' : '#721c24'}">
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <span>${cuadraMovimientos ? '✅' : '❌'}</span>
                    Movimientos: ${cuadraMovimientos ? 'Cuadran correctamente' : `No cuadran - Diferencia: $${formatNumber(Math.abs(diferenciaMovimientos))}`}
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <span>${cuadraSaldos ? '✅' : '❌'}</span>
                    Saldos: ${cuadraSaldos ? 'Cuadran correctamente' : `No cuadran - Diferencia: $${formatNumber(Math.abs(diferenciaSaldos))}`}
                </div>
                ${!cuadraMovimientos || !cuadraSaldos ? `
                <div style="margin-top: 0.5rem; padding: 0.75rem; background: rgba(255,255,255,0.3); border-radius: 4px; font-size: 0.9rem;">
                    <strong>💡 Sugerencias:</strong><br>
                    • Verifique que todas las transacciones tengan solo cargo O abono<br>
                    • Revise los decimales en los montos<br>
                    • Confirme que los tipos de cuenta sean correctos
                </div>
                ` : ''}
            </div>
        </div>`;
    
    container.innerHTML = html;
}

// FUNCIÓN PARA CARGAR DATOS DE EJEMPLO (Balanza que cuadra)
function cargarDatosEjemplo() {
    if (!confirm('¿Cargar datos de ejemplo de la balanza proporcionada? Esto reemplazará los datos actuales.')) {
        return;
    }

    // Limpiar transacciones existentes
    transacciones = [];
    
    // Reiniciar saldos
    Object.keys(saldosCuentas).forEach(cuenta => {
        saldosCuentas[cuenta] = 0;
    });

    // Transacciones basadas en la balanza proporcionada
    const transaccionesEjemplo = [
        // Caja
        { fecha: '2025-09-30', cuenta: 'Caja', cargo: 10000, abono: 0, concepto: 'Aporte inicial' },
        { fecha: '2025-09-30', cuenta: 'Caja', cargo: 0, abono: 3852.36, concepto: 'Pagos varios' },
        
        // Banco
        { fecha: '2025-09-30', cuenta: 'Banco', cargo: 102200, abono: 0, concepto: 'Depósito inicial' },
        { fecha: '2025-09-30', cuenta: 'Banco', cargo: 0, abono: 31584, concepto: 'Pagos y transferencias' },
        
        // Mercancía
        { fecha: '2025-09-30', cuenta: 'Mercancía, Inventario', cargo: 28321, abono: 0, concepto: 'Compra de inventario' },
        
        // Activos fijos
        { fecha: '2025-09-30', cuenta: 'Terreno', cargo: 3000000, abono: 0, concepto: 'Compra de terreno' },
        { fecha: '2025-09-30', cuenta: 'Edificio', cargo: 1500000, abono: 0, concepto: 'Compra de edificio' },
        { fecha: '2025-09-30', cuenta: 'Mobiliario', cargo: 35000, abono: 0, concepto: 'Compra de mobiliario' },
        { fecha: '2025-09-30', cuenta: 'Equipo de cómputo', cargo: 15000, abono: 0, concepto: 'Compra de equipo' },
        { fecha: '2025-09-30', cuenta: 'Equipo de entrega y reparto', cargo: 20000, abono: 0, concepto: 'Compra de equipo reparto' },
        { fecha: '2025-09-30', cuenta: 'Equipo de transporte', cargo: 50000, abono: 0, concepto: 'Compra de vehículo' },
        { fecha: '2025-09-30', cuenta: 'Gastos de instalación', cargo: 25000, abono: 0, concepto: 'Gastos de instalación' },
        
        // Capital social
        { fecha: '2025-09-30', cuenta: 'Capital social', cargo: 0, abono: 4709000, concepto: 'Aporte de capital' },
        
        // IVA
        { fecha: '2025-09-30', cuenta: 'IVA acreditable', cargo: 3315.36, abono: 0, concepto: 'IVA compras' },
        { fecha: '2025-09-30', cuenta: 'IVA por acreditar', cargo: 6656, abono: 0, concepto: 'IVA por acreditar' },
        
        // Pasivos
        { fecha: '2025-09-30', cuenta: 'Documentos por pagar', cargo: 0, abono: 11600, concepto: 'Documentos por pagar' },
        { fecha: '2025-09-30', cuenta: 'Acreedores', cargo: 0, abono: 7656, concepto: 'Acreedores varios' },
        
        // Gastos
        { fecha: '2025-09-30', cuenta: 'Papelería y utiles', cargo: 3000, abono: 0, concepto: 'Compra de papelería' },
        { fecha: '2025-09-30', cuenta: 'Compras', cargo: 27500, abono: 0, concepto: 'Compras del periodo' },
        { fecha: '2025-09-30', cuenta: 'Gastos de venta', cargo: 10500, abono: 0, concepto: 'Gastos de venta' },
        { fecha: '2025-09-30', cuenta: 'Gastos de admon', cargo: 16879.16, abono: 0, concepto: 'Gastos administrativos' },
        { fecha: '2025-09-30', cuenta: 'Gastos generales', cargo: 500, abono: 0, concepto: 'Gastos generales varios' }, // EJEMPLO CON GASTOS GENERALES
        
        // Rentas y anticipos
        { fecha: '2025-09-30', cuenta: 'Rentas pagadas por anticipado', cargo: 4500, abono: 4500, concepto: 'Pago de rentas' },
        { fecha: '2025-09-30', cuenta: 'Anticipo de clientes', cargo: 3000, abono: 3000, concepto: 'Anticipo de clientes' },
        
        // Ventas e IVA
        { fecha: '2025-09-30', cuenta: 'IVA trasladado', cargo: 480, abono: 7680, concepto: 'IVA trasladado' },
        { fecha: '2025-09-30', cuenta: 'Proveedores', cargo: 0, abono: 29000, concepto: 'Compra a proveedores' },
        { fecha: '2025-09-30', cuenta: 'Ventas', cargo: 0, abono: 50000, concepto: 'Ventas del periodo' },
        { fecha: '2025-09-30', cuenta: 'Clientes', cargo: 5800, abono: 0, concepto: 'Ventas a crédito' },
        { fecha: '2025-09-30', cuenta: 'IVA por trasladar', cargo: 0, abono: 800, concepto: 'IVA por trasladar' },
        
        // Depreciaciones (como abonos a cuentas de activo)
        { fecha: '2025-09-30', cuenta: 'Dep. Acum. Edificio', cargo: 0, abono: 6250, concepto: 'Depreciación edificio' },
        { fecha: '2025-09-30', cuenta: 'Dep. Acum. Eq. Transporte', cargo: 0, abono: 291.67, concepto: 'Depreciación equipo transporte' },
        { fecha: '2025-09-30', cuenta: 'Dep. Acum. Eq. Cómputo', cargo: 0, abono: 375, concepto: 'Depreciación equipo cómputo' },
        { fecha: '2025-09-30', cuenta: 'Dep. Acum. Mobiliario y Eq. Admon.', cargo: 0, abono: 416.67, concepto: 'Depreciación mobiliario' },
        { fecha: '2025-09-30', cuenta: 'Dep. Acum. Eq. Entrega y Reparto', cargo: 0, abono: 1041.67, concepto: 'Depreciación equipo reparto' },
        { fecha: '2025-09-30', cuenta: 'Dep. Acum. Gastos de instalación', cargo: 0, abono: 104.17, concepto: 'Depreciación gastos instalación' }
    ];

    // Procesar cada transacción
    transaccionesEjemplo.forEach(tx => {
        const cuentaData = findAccountByName(tx.cuenta);
        if (cuentaData) {
            const tipoCuenta = cuentaData.tipo;
            
            if (tipoCuenta === 'Activo' || tipoCuenta === 'Gasto') {
                saldosCuentas[tx.cuenta] = (saldosCuentas[tx.cuenta] || 0) + (tx.cargo - tx.abono);
            } else {
                saldosCuentas[tx.cuenta] = (saldosCuentas[tx.cuenta] || 0) + (tx.abono - tx.cargo);
            }
            
            transacciones.push(tx);
        }
    });

    // Guardar y actualizar
    guardarDatos();
    renderHistory();
    renderSelectOptions();
    
    alert('✅ Datos de ejemplo cargados correctamente. La balanza debería cuadrar ahora.');
}

// FUNCIÓN ESPECIAL PARA LIBRO MAYOR CON CUENTAS T
function generarLibroMayor() {
    const container = document.getElementById('report-container-mayor') || document.getElementById('report-container');
    let html = `
        <div class="report-container">
            <div class="report-header">
                <h3>🧾 Libro Mayor - Cuentas T</h3>
                <div class="report-meta">Estructura de Cuentas T para análisis contable</div>
            </div>`;
    
    if (transacciones.length === 0) {
        html += `
            <div class="empty-state">
                <span class="icon">📊</span>
                <h4>No hay transacciones registradas</h4>
                <p>Registre algunas transacciones para generar el libro mayor.</p>
            </div>
        </div>`;
        container.innerHTML = html;
        return;
    }
    
    // Generar Cuentas T para cada cuenta que tenga transacciones
    let cuentasConMovimientos = 0;
    
    catalogoCuentas.forEach(cuenta => {
        const transaccionesCuenta = transacciones.filter(tx => tx.cuenta === cuenta.cuenta);
        
        if (transaccionesCuenta.length > 0) {
            cuentasConMovimientos++;
            
            let totalDebe = 0;
            let totalHaber = 0;
            let movimientosDebe = [];
            let movimientosHaber = [];
            
            // Procesar transacciones
            transaccionesCuenta.forEach(tx => {
                if (tx.cargo > 0) {
                    movimientosDebe.push({
                        concepto: tx.concepto || 'Movimiento',
                        monto: tx.cargo,
                        fecha: tx.fecha
                    });
                    totalDebe += tx.cargo;
                }
                if (tx.abono > 0) {
                    movimientosHaber.push({
                        concepto: tx.concepto || 'Movimiento',
                        monto: tx.abono,
                        fecha: tx.fecha
                    });
                    totalHaber += tx.abono;
                }
            });
            
            // Calcular saldo
            let saldo = 0;
            let tipoSaldo = '';
            
            if (['Activo', 'Gasto'].includes(cuenta.tipo)) {
                saldo = totalDebe - totalHaber;
                tipoSaldo = saldo >= 0 ? 'deudor' : 'acreedor';
            } else {
                saldo = totalHaber - totalDebe;
                tipoSaldo = saldo >= 0 ? 'acreedor' : 'deudor';
            }
            
            html += `
                <div class="t-account">
                    <div class="t-account-header">
                        ${cuenta.cuenta} - ${cuenta.tipo}
                    </div>
                    <div class="t-account-content">
                        <div class="t-account-side debe">
                            <div class="t-side-header">DEBE</div>
                            ${movimientosDebe.map(mov => `
                                <div class="t-movement">
                                    <span>${mov.concepto}<br><small>${mov.fecha}</small></span>
                                    <span>$${formatNumber(mov.monto)}</span>
                                </div>
                            `).join('')}
                            <div class="t-total">
                                <span>Movimiento Deudor</span>
                                <span>$${formatNumber(totalDebe)}</span>
                            </div>
                            ${tipoSaldo === 'deudor' ? `
                                <div class="t-saldo">
                                    <span>Saldo Deudor</span>
                                    <span>$${formatNumber(Math.abs(saldo))}</span>
                                </div>
                            ` : ''}
                        </div>
                        
                        <div class="t-account-side haber">
                            <div class="t-side-header">HABER</div>
                            ${movimientosHaber.map(mov => `
                                <div class="t-movement">
                                    <span>${mov.concepto}<br><small>${mov.fecha}</small></span>
                                    <span>$${formatNumber(mov.monto)}</span>
                                </div>
                            `).join('')}
                            <div class="t-total">
                                <span>Movimiento Acreedor</span>
                                <span>$${formatNumber(totalHaber)}</span>
                            </div>
                            ${tipoSaldo === 'acreedor' ? `
                                <div class="t-saldo">
                                    <span>Saldo Acreedor</span>
                                    <span>$${formatNumber(Math.abs(saldo))}</span>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>`;
        }
    });
    
    if (cuentasConMovimientos === 0) {
        html = `
            <div class="report-container">
                <div class="report-header">
                    <h3>🧾 Libro Mayor</h3>
                </div>
                <div class="empty-state">
                    <span class="icon">📊</span>
                    <h4>No hay cuentas con movimientos</h4>
                    <p>Registre transacciones para generar el libro mayor.</p>
                </div>
            </div>`;
    }
    
    container.innerHTML = html;
}

// FUNCIÓN PARA ESTADO DE RESULTADOS CON DATOS DE TU IMAGEN
function generarEstadoResultados() {
    const container = document.getElementById('report-container-resultados') || document.getElementById('report-container');
    
    const fechaActual = new Date().toLocaleDateString();
    
    const html = `
        <div class="report-container">
            <div class="report-header">
                <h3>🌟 Estado de Resultados</h3>
                <div class="report-meta">${fechaActual}</div>
            </div>
            
            <table class="editable-table">
                <thead>
                    <tr>
                        <th style="width: 60%">Concepto</th>
                        <th style="width: 20%">Valor</th>
                        <th style="width: 20%">Total</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Ventas Netas -->
                    <tr>
                        <td><strong>Ventas netas</strong></td>
                        <td>
                            <input type="number" class="editable-input" id="ventas-netas" value="15000" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                        <td rowspan="4" class="calculated-cell" id="total-ventas-netas">$15,000.000</td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Desventas s/ventas</td>
                        <td>
                            <input type="number" class="editable-input" id="desventas-ventas" value="0" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Devoluciones s/ventas</td>
                        <td>
                            <input type="number" class="editable-input" id="devoluciones-ventas" value="0" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Rebajas s/ventas</td>
                        <td>
                            <input type="number" class="editable-input" id="rebajas-ventas" value="0" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                    </tr>
                    
                    <!-- Inventario y Compras -->
                    <tr>
                        <td><strong>Inventario inicial</strong></td>
                        <td>
                            <input type="number" class="editable-input" id="inventario-inicial" value="25000" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                        <td class="calculated-cell" id="display-inventario-inicial">$25,000.000</td>
                    </tr>
                    <tr>
                        <td><strong>Compras</strong></td>
                        <td>
                            <input type="number" class="editable-input" id="compras" value="27500" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                        <td rowspan="5" class="calculated-cell" id="total-compras-netas">$27,500.000</td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Gastos de compras</td>
                        <td>
                            <input type="number" class="editable-input" id="gastos-compras" value="0" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Descuentos s/compras</td>
                        <td>
                            <input type="number" class="editable-input" id="descuentos-compras" value="0" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Devoluciones s/compras</td>
                        <td>
                            <input type="number" class="editable-input" id="devoluciones-compras" value="0" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Rebajas s/compras</td>
                        <td>
                            <input type="number" class="editable-input" id="rebajas-compras" value="0" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                    </tr>
                    
                    <!-- Cálculos Intermedios -->
                    <tr>
                        <td><strong>Mercancías disponibles</strong></td>
                        <td></td>
                        <td class="calculated-cell" id="mercaderias-disponibles">$52,500.000</td>
                    </tr>
                    <tr>
                        <td><strong>Inventario Final</strong></td>
                        <td>
                            <input type="number" class="editable-input" id="inventario-final" value="52500" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                        <td class="calculated-cell" id="display-inventario-final">$52,500.000</td>
                    </tr>
                    <tr>
                        <td><strong>Costo de venta</strong></td>
                        <td></td>
                        <td class="calculated-cell" id="costo-venta">$0.000</td>
                    </tr>
                    <tr>
                        <td><strong>Utilidad bruta</strong></td>
                        <td></td>
                        <td class="calculated-cell" id="utilidad-bruta">$15,000.000</td>
                    </tr>
                    
                    <!-- Gastos de Operación -->
                    <tr>
                        <td><strong>Gastos de operación</strong></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Gastos de ventas</td>
                        <td>
                            <input type="number" class="editable-input" id="gastos-ventas" value="4500" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                        <td class="calculated-cell" id="display-gastos-ventas">$4,500.000</td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Gastos de Administración</td>
                        <td>
                            <input type="number" class="editable-input" id="gastos-administracion" value="11479.16" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                        <td class="calculated-cell" id="display-gastos-admin">$11,479.160</td>
                    </tr>
                    <tr>
                        <td style="padding-left: 2rem;">Gastos generales</td>
                        <td>
                            <input type="number" class="editable-input" id="gastos-generales" value="500" step="0.001" onchange="calcularEstadoResultados()">
                        </td>
                        <td class="calculated-cell" id="display-gastos-generales">$500.000</td>
                    </tr>
                    
                    <!-- Resultado Final -->
                    <tr style="background: linear-gradient(135deg, var(--pastel-pink), var(--lavender));">
                        <td><strong>Utilidad por operación</strong></td>
                        <td></td>
                        <td class="calculated-cell" id="utilidad-operacion">$-1,479.160</td>
                    </tr>
                    <tr style="background: linear-gradient(135deg, var(--magic-pink), var(--hot-pink)); color: white;">
                        <td><strong>UTILIDAD NETA DEL EJERCICIO</strong></td>
                        <td></td>
                        <td style="font-weight: 700; font-size: 1.2rem; text-align: right; padding: 1.2rem;" id="utilidad-neta">$-1,479.160</td>
                    </tr>
                </tbody>
            </table>
            
            <div style="margin-top: 2rem; text-align: center;">
                <button class="magic-btn" onclick="guardarEstadoResultados()">
                    <span>💾 Guardar Estado de Resultados</span>
                </button>
            </div>
        </div>`;
    
    container.innerHTML = html;
    
    // Calcular valores iniciales y cargar datos guardados
    setTimeout(() => {
        calcularEstadoResultados();
        cargarEstadoResultadosGuardado();
    }, 100);
}

// FUNCIÓN PARA CALCULAR ESTADO DE RESULTADOS
function calcularEstadoResultados() {
    // Obtener valores de los inputs
    const ventasNetas = parseFloat(document.getElementById('ventas-netas').value) || 0;
    const desventasVentas = parseFloat(document.getElementById('desventas-ventas').value) || 0;
    const devolucionesVentas = parseFloat(document.getElementById('devoluciones-ventas').value) || 0;
    const rebajasVentas = parseFloat(document.getElementById('rebajas-ventas').value) || 0;
    
    const inventarioInicial = parseFloat(document.getElementById('inventario-inicial').value) || 0;
    const compras = parseFloat(document.getElementById('compras').value) || 0;
    const gastosCompras = parseFloat(document.getElementById('gastos-compras').value) || 0;
    const descuentosCompras = parseFloat(document.getElementById('descuentos-compras').value) || 0;
    const devolucionesCompras = parseFloat(document.getElementById('devoluciones-compras').value) || 0;
    const rebajasCompras = parseFloat(document.getElementById('rebajas-compras').value) || 0;
    
    const inventarioFinal = parseFloat(document.getElementById('inventario-final').value) || 0;
    const gastosVentas = parseFloat(document.getElementById('gastos-ventas').value) || 0;
    const gastosAdministracion = parseFloat(document.getElementById('gastos-administracion').value) || 0;
    const gastosGenerales = parseFloat(document.getElementById('gastos-generales').value) || 0;
    
    // Cálculos
    const totalVentasNetas = ventasNetas - desventasVentas - devolucionesVentas - rebajasVentas;
    const totalComprasNetas = compras + gastosCompras - descuentosCompras - devolucionesCompras - rebajasCompras;
    const mercaderiasDisponibles = inventarioInicial + totalComprasNetas;
    const costoVenta = mercaderiasDisponibles - inventarioFinal;
    const utilidadBruta = totalVentasNetas - costoVenta;
    const totalGastosOperacion = gastosVentas + gastosAdministracion + gastosGenerales;
    const utilidadOperacion = utilidadBruta - totalGastosOperacion;
    const utilidadNeta = utilidadOperacion;
    
    // Actualizar displays
    if (document.getElementById('total-ventas-netas')) {
        document.getElementById('total-ventas-netas').textContent = `$${formatNumber(totalVentasNetas)}`;
        document.getElementById('display-inventario-inicial').textContent = `$${formatNumber(inventarioInicial)}`;
        document.getElementById('total-compras-netas').textContent = `$${formatNumber(totalComprasNetas)}`;
        document.getElementById('mercaderias-disponibles').textContent = `$${formatNumber(mercaderiasDisponibles)}`;
        document.getElementById('display-inventario-final').textContent = `$${formatNumber(inventarioFinal)}`;
        document.getElementById('costo-venta').textContent = `$${formatNumber(costoVenta)}`;
        document.getElementById('utilidad-bruta').textContent = `$${formatNumber(utilidadBruta)}`;
        document.getElementById('display-gastos-ventas').textContent = `$${formatNumber(gastosVentas)}`;
        document.getElementById('display-gastos-admin').textContent = `$${formatNumber(gastosAdministracion)}`;
        document.getElementById('display-gastos-generales').textContent = `$${formatNumber(gastosGenerales)}`;
        document.getElementById('utilidad-operacion').textContent = `$${formatNumber(utilidadOperacion)}`;
        document.getElementById('utilidad-neta').textContent = `$${formatNumber(utilidadNeta)}`;
    }
}

// FUNCIÓN PARA GUARDAR ESTADO DE RESULTADOS
function guardarEstadoResultados() {
    const estadoResultados = {
        fecha: new Date().toISOString(),
        ventasNetas: parseFloat(document.getElementById('ventas-netas').value) || 0,
        desventasVentas: parseFloat(document.getElementById('desventas-ventas').value) || 0,
        devolucionesVentas: parseFloat(document.getElementById('devoluciones-ventas').value) || 0,
        rebajasVentas: parseFloat(document.getElementById('rebajas-ventas').value) || 0,
        inventarioInicial: parseFloat(document.getElementById('inventario-inicial').value) || 0,
        compras: parseFloat(document.getElementById('compras').value) || 0,
        gastosCompras: parseFloat(document.getElementById('gastos-compras').value) || 0,
        descuentosCompras: parseFloat(document.getElementById('descuentos-compras').value) || 0,
        devolucionesCompras: parseFloat(document.getElementById('devoluciones-compras').value) || 0,
        rebajasCompras: parseFloat(document.getElementById('rebajas-compras').value) || 0,
        inventarioFinal: parseFloat(document.getElementById('inventario-final').value) || 0,
        gastosVentas: parseFloat(document.getElementById('gastos-ventas').value) || 0,
        gastosAdministracion: parseFloat(document.getElementById('gastos-administracion').value) || 0,
        gastosGenerales: parseFloat(document.getElementById('gastos-generales').value) || 0
    };
    
    localStorage.setItem(STORAGE_KEYS.ESTADO_RESULTADOS, JSON.stringify(estadoResultados));
    
    // Mostrar indicador de guardado
    const indicator = document.getElementById('save-indicator');
    if (indicator) {
        indicator.textContent = '💾 Estado de Resultados guardado mágicamente';
        indicator.classList.add('show');
        setTimeout(() => {
            indicator.classList.remove('show');
        }, 3000);
    }
    
    alert('✨ Estado de Resultados guardado exitosamente');
}

// FUNCIÓN PARA CARGAR ESTADO DE RESULTADOS GUARDADO
function cargarEstadoResultadosGuardado() {
    const guardado = localStorage.getItem(STORAGE_KEYS.ESTADO_RESULTADOS);
    if (guardado) {
        const datos = JSON.parse(guardado);
        
        // Actualizar inputs con datos guardados
        Object.keys(datos).forEach(key => {
            if (key !== 'fecha' && document.getElementById(key)) {
                document.getElementById(key).value = datos[key];
            }
        });
        
        // Recalcular
        calcularEstadoResultados();
    }
}

// FUNCIÓN CORREGIDA PARA BALANCE GENERAL - CUADRADO Y COMPLETO
function generarBalanceGeneral() {
    const container = document.getElementById('report-container-balance') || document.getElementById('report-container');
    
    // Calcular totales basados en tus cuentas existentes
    const totalActivo = calcularTotalActivo();
    
    if (totalActivo === 0) {
        const html = `
            <div class="report-container">
                <div class="report-header">
                    <h3>🏰 Balance General</h3>
                </div>
                <div class="empty-state">
                    <span class="icon">📊</span>
                    <h4>No hay datos contables registrados</h4>
                    <p>Registre transacciones para generar el balance general.</p>
                </div>
            </div>`;
        container.innerHTML = html;
        return;
    }
    
    // ESTRUCTURA COMPLETA BASADA EN TU IMAGEN
    
    // ACTIVOS CIRCULANTES - TODAS LAS CUENTAS QUE EXISTEN
    const activosCirculantes = [
        { nombre: 'Caja', saldo: saldosCuentas['Caja'] || 0 },
        { nombre: 'Banco', saldo: saldosCuentas['Banco'] || 0 },
        { nombre: 'Clientes', saldo: saldosCuentas['Clientes'] || 0 },
        { nombre: 'Mercancía, Inventario', saldo: saldosCuentas['Mercancía, Inventario'] || 0 },
        { nombre: 'IVA acreditable', saldo: saldosCuentas['IVA acreditable'] || 0 },
        { nombre: 'IVA por acreditar', saldo: saldosCuentas['IVA por acreditar'] || 0 },
        { nombre: 'Papelería y utiles', saldo: saldosCuentas['Papelería y utiles'] || 0 },
        { nombre: 'Rentas pagadas por anticipado', saldo: saldosCuentas['Rentas pagadas por anticipado'] || 0 }
    ].filter(item => item.saldo !== 0); // Solo mostrar cuentas con saldo

    // ACTIVOS FIJOS - TODAS LAS CUENTAS QUE EXISTEN
    const activosFijos = [
        { nombre: 'Terreno', saldo: saldosCuentas['Terreno'] || 0 },
        { nombre: 'Edificio', saldo: saldosCuentas['Edificio'] || 0 },
        { nombre: 'Mobiliario', saldo: saldosCuentas['Mobiliario'] || 0 },
        { nombre: 'Equipo de cómputo', saldo: saldosCuentas['Equipo de cómputo'] || 0 },
        { nombre: 'Equipo de entrega y reparto', saldo: saldosCuentas['Equipo de entrega y reparto'] || 0 },
        { nombre: 'Equipo de transporte', saldo: saldosCuentas['Equipo de transporte'] || 0 },
        { nombre: 'Gastos de instalación', saldo: saldosCuentas['Gastos de instalación'] || 0 }
    ].filter(item => item.saldo !== 0);

    // DEPRECIACIONES ACUMULADAS - CORREGIDO: estas son cuentas de ACTIVO (negativas)
    const depreciaciones = [
        { nombre: 'Dep. Acum. Edificio', saldo: saldosCuentas['Dep. Acum. Edificio'] || 0 },
        { nombre: 'Dep. Acum. Eq. Transporte', saldo: saldosCuentas['Dep. Acum. Eq. Transporte'] || 0 },
        { nombre: 'Dep. Acum. Eq. Cómputo', saldo: saldosCuentas['Dep. Acum. Eq. Cómputo'] || 0 },
        { nombre: 'Dep. Acum. Mobiliario y Eq. Admon.', saldo: saldosCuentas['Dep. Acum. Mobiliario y Eq. Admon.'] || 0 },
        { nombre: 'Dep. Acum. Eq. Entrega y Reparto', saldo: saldosCuentas['Dep. Acum. Eq. Entrega y Reparto'] || 0 },
        { nombre: 'Dep. Acum. Gastos de instalación', saldo: saldosCuentas['Dep. Acum. Gastos de instalación'] || 0 }
    ].filter(item => item.saldo !== 0);

    // PASIVOS CIRCULANTES - TODAS LAS CUENTAS QUE EXISTEN
    const pasivosCirculantes = [
        { nombre: 'Documentos por pagar', saldo: saldosCuentas['Documentos por pagar'] || 0 },
        { nombre: 'Acreedores', saldo: saldosCuentas['Acreedores'] || 0 },
        { nombre: 'Anticipo de clientes', saldo: saldosCuentas['Anticipo de clientes'] || 0 },
        { nombre: 'IVA trasladado', saldo: saldosCuentas['IVA trasladado'] || 0 },
        { nombre: 'IVA por trasladar', saldo: saldosCuentas['IVA por trasladar'] || 0 },
        { nombre: 'Proveedores', saldo: saldosCuentas['Proveedores'] || 0 }
    ].filter(item => item.saldo !== 0);

    // CAPITAL CONTABLE - TODAS LAS CUENTAS QUE EXISTEN
    const capitalContable = [
        { nombre: 'Capital social', saldo: saldosCuentas['Capital social'] || 0 }
    ].filter(item => item.saldo !== 0);

    // CALCULAR TOTALES CORRECTAMENTE
    
    // Activo Circulante
    const totalActivoCirculante = activosCirculantes.reduce((sum, item) => sum + item.saldo, 0);
    
    // Activo Fijo Bruto (sin depreciar)
    const totalActivoFijoBruto = activosFijos.reduce((sum, item) => sum + item.saldo, 0);
    
    // Total Depreciación (estas cuentas tienen saldo negativo en activos)
    const totalDepreciacion = depreciaciones.reduce((sum, item) => sum + Math.abs(item.saldo), 0);
    
    // Activo Fijo Neto (bruto - depreciación)
    const totalActivoFijoNeto = totalActivoFijoBruto - totalDepreciacion;
    
    // Total Activos
    const totalActivos = totalActivoCirculante + totalActivoFijoNeto;
    
    // Pasivos
    const totalPasivos = pasivosCirculantes.reduce((sum, item) => sum + item.saldo, 0);
    
    // Capital Contable
    const totalCapital = capitalContable.reduce((sum, item) => sum + item.saldo, 0);
    
    // Utilidad/Pérdida del Ejercicio (Ventas - Gastos - Compras)
    const utilidadEjercicio = calcularUtilidadEjercicio();
    
    // Total Capital Contable (Capital + Utilidad)
    const totalCapitalContable = totalCapital + utilidadEjercicio;
    
    // Total Pasivo + Capital
    const totalPasivoCapital = totalPasivos + totalCapitalContable;
    
    // Diferencia para verificar si cuadra
    const diferencia = Math.abs(totalActivos - totalPasivoCapital);
    const cuadra = diferencia < 0.001;

    const html = `
        <div class="report-container">
            <div class="report-header">
                <h3>🏰 Balance General</h3>
                <div class="report-meta">Al ${new Date().toLocaleDateString()}</div>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 1.5rem;">
                
                <!-- ACTIVO -->
                <div style="border: 2px solid #4A90E2; border-radius: 8px; background: white; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <div style="background: #4A90E2; color: white; padding: 1rem; font-weight: bold; text-align: center; border-radius: 6px 6px 0 0;">
                        <h4 style="margin: 0; font-size: 1.2rem;">ACTIVO</h4>
                    </div>
                    
                    <div style="padding: 1rem;">
                        <!-- Activo Circulante -->
                        <div style="margin-bottom: 1.5rem;">
                            <h5 style="color: #2C3E50; margin-bottom: 0.75rem; font-weight: 600; border-bottom: 2px solid #4A90E2; padding-bottom: 0.5rem;">ACTIVO CIRCULANTE</h5>
                            ${activosCirculantes.length > 0 ? 
                                activosCirculantes.map(item => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #f0f0f0;">
                                    <span style="font-size: 0.95rem;">${item.nombre}</span>
                                    <span style="font-weight: 600; font-size: 0.95rem;">$${formatNumber(item.saldo)}</span>
                                </div>`).join('') 
                                : '<div style="text-align: center; color: #6c757d; padding: 1rem;">No hay cuentas con saldo</div>'
                            }
                            
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; margin-top: 0.5rem; border-top: 2px solid #4A90E2; font-weight: 700; background: #f8f9fa; padding: 1rem; border-radius: 4px;">
                                <span>TOTAL ACTIVO CIRCULANTE</span>
                                <span>$${formatNumber(totalActivoCirculante)}</span>
                            </div>
                        </div>
                        
                        <!-- Activo Fijo -->
                        <div style="margin-bottom: 1.5rem;">
                            <h5 style="color: #2C3E50; margin-bottom: 0.75rem; font-weight: 600; border-bottom: 2px solid #4A90E2; padding-bottom: 0.5rem;">ACTIVO FIJO</h5>
                            
                            ${activosFijos.length > 0 ? 
                                activosFijos.map(item => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #f0f0f0;">
                                    <span style="font-size: 0.95rem;">${item.nombre}</span>
                                    <span style="font-weight: 600; font-size: 0.95rem;">$${formatNumber(item.saldo)}</span>
                                </div>`).join('') 
                                : '<div style="text-align: center; color: #6c757d; padding: 1rem;">No hay cuentas con saldo</div>'
                            }
                            
                            <!-- Depreciaciones Acumuladas -->
                            ${depreciaciones.length > 0 ? `
                            <div style="margin-top: 1rem; padding: 0.75rem; background: #fff5f5; border-radius: 4px; border-left: 4px solid #E74C3C;">
                                <h6 style="color: #E74C3C; margin-bottom: 0.75rem; font-weight: 600;">DEPRECIACIONES ACUMULADAS</h6>
                                ${depreciaciones.map(dep => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.4rem 0; font-size: 0.9rem; color: #E74C3C;">
                                    <span>${dep.nombre}</span>
                                    <span style="font-weight: 600;">($${formatNumber(dep.saldo)})</span>
                                </div>`).join('')}
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; margin-top: 0.5rem; border-top: 1px solid #E74C3C; font-weight: 600;">
                                    <span>Total Depreciación</span>
                                    <span>($${formatNumber(totalDepreciacion)})</span>
                                </div>
                            </div>` : ''}
                            
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; margin-top: 0.5rem; border-top: 2px solid #4A90E2; font-weight: 700; background: #f8f9fa; padding: 1rem; border-radius: 4px;">
                                <span>TOTAL ACTIVO FIJO NETO</span>
                                <span>$${formatNumber(totalActivoFijoNeto)}</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- TOTAL ACTIVO -->
                    <div style="background: linear-gradient(135deg, #4A90E2, #357ABD); color: white; padding: 1.2rem; font-weight: 700; font-size: 1.1rem; border-top: 3px solid #2C5AA0;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>TOTAL ACTIVO</span>
                            <span>$${formatNumber(totalActivos)}</span>
                        </div>
                    </div>
                </div>
                
                <!-- PASIVO Y CAPITAL -->
                <div style="border: 2px solid #27AE60; border-radius: 8px; background: white; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <div style="background: #27AE60; color: white; padding: 1rem; font-weight: bold; text-align: center; border-radius: 6px 6px 0 0;">
                        <h4 style="margin: 0; font-size: 1.2rem;">PASIVO Y CAPITAL</h4>
                    </div>
                    
                    <div style="padding: 1rem;">
                        <!-- Pasivo -->
                        <div style="margin-bottom: 1.5rem;">
                            <h5 style="color: #2C3E50; margin-bottom: 0.75rem; font-weight: 600; border-bottom: 2px solid #27AE60; padding-bottom: 0.5rem;">PASIVO</h5>
                            ${pasivosCirculantes.length > 0 ? 
                                pasivosCirculantes.map(item => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #f0f0f0;">
                                    <span style="font-size: 0.95rem;">${item.nombre}</span>
                                    <span style="font-weight: 600; font-size: 0.95rem;">$${formatNumber(item.saldo)}</span>
                                </div>`).join('') 
                                : '<div style="text-align: center; color: #6c757d; padding: 1rem;">No hay cuentas con saldo</div>'
                            }
                            
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; margin-top: 0.5rem; border-top: 2px solid #27AE60; font-weight: 700; background: #f8f9fa; padding: 1rem; border-radius: 4px;">
                                <span>TOTAL PASIVO</span>
                                <span>$${formatNumber(totalPasivos)}</span>
                            </div>
                        </div>
                        
                        <!-- Capital Contable -->
                        <div>
                            <h5 style="color: #2C3E50; margin-bottom: 0.75rem; font-weight: 600; border-bottom: 2px solid #27AE60; padding-bottom: 0.5rem;">CAPITAL CONTABLE</h5>
                            ${capitalContable.length > 0 ? 
                                capitalContable.map(item => `
                                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #f0f0f0;">
                                    <span style="font-size: 0.95rem;">${item.nombre}</span>
                                    <span style="font-weight: 600; font-size: 0.95rem;">$${formatNumber(item.saldo)}</span>
                                </div>`).join('') 
                                : '<div style="text-align: center; color: #6c757d; padding: 1rem;">No hay cuentas con saldo</div>'
                            }
                            
                            <!-- Utilidad/Pérdida del Ejercicio -->
                            ${utilidadEjercicio !== 0 ? `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #f0f0f0;">
                                <span style="font-size: 0.95rem; color: ${utilidadEjercicio >= 0 ? '#27AE60' : '#E74C3C'};">${utilidadEjercicio >= 0 ? 'Utilidad del Ejercicio' : 'Pérdida del Ejercicio'}</span>
                                <span style="font-weight: 600; font-size: 0.95rem; color: ${utilidadEjercicio >= 0 ? '#27AE60' : '#E74C3C'};">${utilidadEjercicio >= 0 ? '$' : '($'}${formatNumber(Math.abs(utilidadEjercicio))}${utilidadEjercicio >= 0 ? '' : ')'}</span>
                            </div>` : ''}
                            
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; margin-top: 0.5rem; border-top: 2px solid #27AE60; font-weight: 700; background: #f8f9fa; padding: 1rem; border-radius: 4px;">
                                <span>TOTAL CAPITAL CONTABLE</span>
                                <span>$${formatNumber(totalCapitalContable)}</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- TOTAL PASIVO + CAPITAL -->
                    <div style="background: linear-gradient(135deg, #27AE60, #219653); color: white; padding: 1.2rem; font-weight: 700; font-size: 1.1rem; border-top: 3px solid #1E8449;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>TOTAL PASIVO + CAPITAL</span>
                            <span>$${formatNumber(totalPasivoCapital)}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- VERIFICACIÓN DE BALANCE -->
            <div style="margin-top: 2rem; padding: 1.5rem; border-radius: 12px; background: ${cuadra ? 'linear-gradient(135deg, #d4edda, #c3e6cb)' : 'linear-gradient(135deg, #f8d7da, #f5c6cb)'}; color: ${cuadra ? '#155724' : '#721c24'}; text-align: center; font-weight: 600; border: 3px solid ${cuadra ? '#27AE60' : '#E74C3C'}; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <span style="font-size: 1.5rem; margin-right: 0.5rem;">${cuadra ? '✅' : '❌'}</span>
                ${cuadra ? 
                  '¡Balance cuadra correctamente! ✨' : 
                  `Balance no cuadra - Diferencia: $${formatNumber(diferencia)}<br>
                   <small style="font-weight: normal; margin-top: 0.5rem; display: block;">
                   Activo: $${formatNumber(totalActivos)} vs Pasivo + Capital: $${formatNumber(totalPasivoCapital)}
                   </small>`
                }
            </div>
            
            <!-- INFORMACIÓN DETALLADA -->
            <div style="margin-top: 1.5rem; padding: 1rem; background: #f8f9fa; border-radius: 8px; border-left: 4px solid #6c757d;">
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; text-align: center;">
                    <div>
                        <div style="font-size: 0.9rem; color: #6c757d;">Activo Circulante</div>
                        <div style="font-weight: 700; font-size: 1.1rem; color: #4A90E2;">$${formatNumber(totalActivoCirculante)}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.9rem; color: #6c757d;">Activo Fijo Neto</div>
                        <div style="font-weight: 700; font-size: 1.1rem; color: #4A90E2;">$${formatNumber(totalActivoFijoNeto)}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.9rem; color: #6c757d;">Total Pasivos</div>
                        <div style="font-weight: 700; font-size: 1.1rem; color: #E74C3C;">$${formatNumber(totalPasivos)}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.9rem; color: #6c757d;">Total Capital</div>
                        <div style="font-weight: 700; font-size: 1.1rem; color: #27AE60;">$${formatNumber(totalCapitalContable)}</div>
                    </div>
                </div>
            </div>
        </div>`;
    
    container.innerHTML = html;
}

// Función auxiliar mejorada para calcular utilidad del ejercicio
function calcularUtilidadEjercicio() {
    const ventas = saldosCuentas['Ventas'] || 0;
    const compras = saldosCuentas['Compras'] || 0;
    const gastosVenta = saldosCuentas['Gastos de venta'] || 0;
    const gastosAdmin = saldosCuentas['Gastos de admon'] || 0;
    const gastosGenerales = saldosCuentas['Gastos generales'] || 0;
    
    // Calcular utilidad/pérdida
    const utilidad = ventas - (compras + gastosVenta + gastosAdmin + gastosGenerales);
    
    return utilidad;
}

// LIBRO DIARIO
function generarLibroDiario() {
    const container = document.getElementById('report-container') || document.getElementById('report-container');
    let html = `
        <div class="report-container">
            <div class="report-header">
                <h3>📖 Libro Diario Mágico</h3>
                <div class="report-meta">Registro cronológico de transacciones</div>
            </div>`;
    
    if (transacciones.length === 0) {
        html += `
            <div class="empty-state">
                <span class="icon">📊</span>
                <h4>No hay transacciones registradas</h4>
                <p>Registre algunas transacciones para generar el libro diario.</p>
            </div>
        </div>`;
        container.innerHTML = html;
        return;
    }
    
    html += `<div class="table-container">
                <table class="report-table">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Cuenta</th>
                            <th>Concepto</th>
                            <th class="text-right">Debe</th>
                            <th class="text-right">Haber</th>
                        </tr>
                    </thead>
                    <tbody>`;
    
    // Agrupar transacciones por fecha
    const transaccionesPorFecha = {};
    
    transacciones.forEach(tx => {
        if (!transaccionesPorFecha[tx.fecha]) {
            transaccionesPorFecha[tx.fecha] = [];
        }
        transaccionesPorFecha[tx.fecha].push(tx);
    });
    
    // Ordenar fechas cronológicamente
    const fechasOrdenadas = Object.keys(transaccionesPorFecha).sort();
    let totalGeneralDebe = 0;
    let totalGeneralHaber = 0;
    
    // Generar filas agrupadas por fecha
    fechasOrdenadas.forEach(fecha => {
        const transaccionesDia = transaccionesPorFecha[fecha];
        let totalDebe = 0;
        let totalHaber = 0;
        
        // Primera fila con fecha
        html += `<tr style="background: var(--pastel-pink); font-weight: 600;">
                    <td><strong>${fecha}</strong></td>
                    <td colspan="4"></td>
                 </tr>`;
        
        // Transacciones del día
        transaccionesDia.forEach((tx, index) => {
            const concepto = tx.concepto || 'Transacción';
            html += `<tr>
                        <td></td>
                        <td><strong>${tx.cuenta}</strong></td>
                        <td>${concepto}</td>
                        <td class="text-right" style="color: #27AE60; font-weight: 600;">${tx.cargo > 0 ? `$${formatNumber(tx.cargo)}` : ''}</td>
                        <td class="text-right" style="color: #E74C3C; font-weight: 600;">${tx.abono > 0 ? `$${formatNumber(tx.abono)}` : ''}</td>
                    </tr>`;
            
            totalDebe += tx.cargo;
            totalHaber += tx.abono;
        });
        
        // Totales del día
        html += `<tr style="background: var(--lavender); font-weight: 600;">
                    <td colspan="3"><strong>Totales del día ${fecha}</strong></td>
                    <td class="text-right"><strong>$${formatNumber(totalDebe)}</strong></td>
                    <td class="text-right"><strong>$${formatNumber(totalHaber)}</strong></td>
                 </tr>`;
                 
        totalGeneralDebe += totalDebe;
        totalGeneralHaber += totalHaber;
    });
    
    // Totales generales
    html += `<tr style="background: linear-gradient(135deg, var(--magic-pink), var(--hot-pink)); color: white; font-weight: 700;">
                <td colspan="3"><strong>TOTAL GENERAL</strong></td>
                <td class="text-right"><strong>$${formatNumber(totalGeneralDebe)}</strong></td>
                <td class="text-right"><strong>$${formatNumber(totalGeneralHaber)}</strong></td>
             </tr>`;
    
    html += `</tbody></table></div>`;
    
    // Verificar si cuadra
    const cuadra = Math.abs(totalGeneralDebe - totalGeneralHaber) < 0.001;
    const diferencia = totalGeneralDebe - totalGeneralHaber;
    
    html += `<div style="margin-top: 1rem; padding: 1.5rem; border-radius: 12px; background: ${cuadra ? 'linear-gradient(135deg, #d4edda, #c3e6cb)' : 'linear-gradient(135deg, #f8d7da, #f5c6cb)'}; color: ${cuadra ? '#155724' : '#721c24'}; text-align: center; font-weight: 600; border: 2px solid ${cuadra ? '#27AE60' : '#E74C3C'};">
                <span style="font-size: 1.5rem; margin-right: 0.5rem;">${cuadra ? '✅' : '❌'}</span>
                ${cuadra ? '¡Libro Diario cuadra correctamente! ✨' : `Libro Diario no cuadra - Diferencia: $${formatNumber(Math.abs(diferencia))}`}
             </div>
        </div>`;
    
    container.innerHTML = html;
}

// =============================================
// MÓDULO DE ARQUEO DE CAJA - MODIFICADO
// =============================================

// Función para generar arqueo de caja MODIFICADA
function generarArqueoCaja() {
    const container = document.getElementById('report-container-arqueo') || document.getElementById('report-container');
    
    const html = `
        <div class="report-container">
            <div class="report-header">
                <h3>💰 Arqueo de Caja</h3>
                <div class="report-meta">Control de efectivo en caja</div>
            </div>
            
            <div class="arqueo-form-container">
                <div class="form-card">
                    <h4>Nuevo Arqueo</h4>
                    <form id="arqueo-form" class="aesthetic-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="arqueo-fecha">📅 Fecha del Arqueo</label>
                                <input type="date" id="arqueo-fecha" class="aesthetic-input" value="${new Date().toISOString().split('T')[0]}" required>
                            </div>
                        </div>
                        
                        <div class="form-row double">
                            <div class="form-group">
                                <label for="arqueo-realiza">👤 Quien Realiza</label>
                                <input type="text" id="arqueo-realiza" class="aesthetic-input" placeholder="Nombre de quien realiza..." required>
                            </div>
                            <div class="form-group">
                                <label for="arqueo-revisa">👁️ Quien Revisa</label>
                                <input type="text" id="arqueo-revisa" class="aesthetic-input" placeholder="Nombre de quien revisa..." required>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label for="arqueo-turno">🕒 Turno</label>
                                <select id="arqueo-turno" class="aesthetic-select" required>
                                    <option value="">Seleccionar turno</option>
                                    <option value="matutino">Matutino</option>
                                    <option value="vespertino">Vespertino</option>
                                    <option value="nocturno">Nocturno</option>
                                    <option value="completo">Completo</option>
                                </select>
                            </div>
                        </div>
                        
                        <h5 style="margin: 1.5rem 0 1rem 0; color: var(--soft-pink); border-bottom: 2px solid var(--pastel-pink); padding-bottom: 0.5rem;">💵 Billetes</h5>
                        
                        <div id="denominaciones-billetes" class="denominaciones-grid">
                            ${configDenominaciones.filter(denom => denom.tipo === 'billete').map(denom => `
                                <div class="denominacion-item">
                                    <label>${denom.descripcion}</label>
                                    <input type="number" 
                                           class="aesthetic-input denominacion-input" 
                                           data-denominacion="${denom.denominacion}"
                                           data-tipo="${denom.tipo}"
                                           min="0" 
                                           value="0"
                                           placeholder="0">
                                </div>
                            `).join('')}
                        </div>
                        
                        <h5 style="margin: 1.5rem 0 1rem 0; color: var(--soft-pink); border-bottom: 2px solid var(--pastel-pink); padding-bottom: 0.5rem;">🪙 Monedas - Pesos</h5>
                        
                        <div id="denominaciones-monedas-pesos" class="denominaciones-grid">
                            ${configDenominaciones.filter(denom => denom.tipo === 'moneda' && denom.denominacion >= 1).map(denom => `
                                <div class="denominacion-item">
                                    <label>${denom.descripcion}</label>
                                    <input type="number" 
                                           class="aesthetic-input denominacion-input" 
                                           data-denominacion="${denom.denominacion}"
                                           data-tipo="${denom.tipo}"
                                           min="0" 
                                           value="0"
                                           placeholder="0">
                                </div>
                            `).join('')}
                        </div>
                        
                        <h5 style="margin: 1.5rem 0 1rem 0; color: var(--soft-pink); border-bottom: 2px solid var(--pastel-pink); padding-bottom: 0.5rem;">🪙 Monedas - Centavos</h5>
                        
                        <div id="denominaciones-monedas-centavos" class="denominaciones-grid">
                            ${configDenominaciones.filter(denom => denom.tipo === 'moneda' && denom.denominacion < 1).map(denom => `
                                <div class="denominacion-item">
                                    <label>${denom.descripcion}</label>
                                    <input type="number" 
                                           class="aesthetic-input denominacion-input" 
                                           data-denominacion="${denom.denominacion}"
                                           data-tipo="${denom.tipo}"
                                           min="0" 
                                           value="0"
                                           placeholder="0">
                                </div>
                            `).join('')}
                        </div>
                        
                        <div class="form-actions">
                            <button type="button" class="action-btn secondary" onclick="calcularArqueo()">
                                <span>🧮 Calcular Total</span>
                            </button>
                            <button type="button" class="action-btn secondary" onclick="generarPDFArqueo()">
                                <span>📄 Generar PDF</span>
                            </button>
                            <button type="submit" class="aesthetic-btn">
                                <span>💾 Guardar Arqueo</span>
                            </button>
                        </div>
                    </form>
                </div>
                
                <div class="resumen-card">
                    <h4>Resumen del Arqueo</h4>
                    <div id="resumen-arqueo" class="resumen-content">
                        <div class="resumen-item">
                            <span>Total Billetes:</span>
                            <span id="total-billetes">$0.000</span>
                        </div>
                        <div class="resumen-item">
                            <span>Total Monedas:</span>
                            <span id="total-monedas">$0.000</span>
                        </div>
                        <div class="resumen-item destacado">
                            <span>Total General:</span>
                            <span id="total-contado">$0.000</span>
                        </div>
                        <div class="resumen-estado" id="estado-arqueo">
                            <span>✨ Listo para guardar</span>
                        </div>
                    </div>
                </div>
            </div>
            
            ${arqueosCaja.length > 0 ? `
            <div style="margin-top: 2rem;">
                <h4>📋 Historial de Arqueos</h4>
                <div class="table-container">
                    <table class="report-table">
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Realiza</th>
                                <th>Revisa</th>
                                <th>Turno</th>
                                <th class="text-right">Total</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${arqueosCaja.map((arqueo, index) => `
                                <tr>
                                    <td>${arqueo.fecha}</td>
                                    <td>${arqueo.quienRealiza}</td>
                                    <td>${arqueo.quienRevisa}</td>
                                    <td>${arqueo.turno}</td>
                                    <td class="text-right">$${formatNumber(arqueo.totalContado)}</td>
                                    <td>
                                        <button class="action-btn small" onclick="verDetalleArqueo(${index})" title="Ver detalle">
                                            👁️ Ver
                                        </button>
                                        <button class="action-btn small" onclick="generarPDFArqueoExistente(${index})" title="Generar PDF">
                                            📄 PDF
                                        </button>
                                        <button class="action-btn small danger" onclick="eliminarArqueo(${index})" title="Eliminar">
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            ` : `
            <div class="empty-state" style="margin-top: 2rem;">
                <span class="icon">💰</span>
                <h4>No hay arqueos registrados</h4>
                <p>Comience realizando un nuevo arqueo de caja</p>
            </div>
            `}
        </div>
    `;
    
    container.innerHTML = html;
    
    // Configurar el formulario de arqueo
    const arqueoForm = document.getElementById('arqueo-form');
    if (arqueoForm) {
        arqueoForm.addEventListener('submit', guardarArqueo);
    }
    
    // Calcular inicialmente
    calcularArqueo();
}

// Función para calcular el arqueo
function calcularArqueo() {
    // Calcular total de denominaciones
    let totalBilletes = 0;
    let totalMonedas = 0;
    let totalContado = 0;
    
    const denominacionInputs = document.querySelectorAll('.denominacion-input');
    
    denominacionInputs.forEach(input => {
        const cantidad = parseInt(input.value) || 0;
        const denominacion = parseFloat(input.dataset.denominacion);
        const subtotal = cantidad * denominacion;
        
        if (input.dataset.tipo === 'billete') {
            totalBilletes += subtotal;
        } else {
            totalMonedas += subtotal;
        }
        
        totalContado += subtotal;
    });
    
    // Actualizar resumen
    document.getElementById('total-billetes').textContent = `$${formatNumber(totalBilletes)}`;
    document.getElementById('total-monedas').textContent = `$${formatNumber(totalMonedas)}`;
    document.getElementById('total-contado').textContent = `$${formatNumber(totalContado)}`;
    
    // Actualizar estado
    const estadoElement = document.getElementById('estado-arqueo');
    if (totalContado > 0) {
        estadoElement.innerHTML = '<span style="color: #2D7D4A;">✅ Listo para guardar</span>';
        estadoElement.className = 'resumen-estado cuadra';
    } else {
        estadoElement.innerHTML = '<span style="color: var(--text-medium);">💫 Ingrese las cantidades</span>';
        estadoElement.className = 'resumen-estado';
    }
}

// Función para guardar el arqueo MODIFICADA
function guardarArqueo(e) {
    e.preventDefault();
    
    const fecha = document.getElementById('arqueo-fecha').value;
    const quienRealiza = document.getElementById('arqueo-realiza').value;
    const quienRevisa = document.getElementById('arqueo-revisa').value;
    const turno = document.getElementById('arqueo-turno').value;
    
    // Recolectar denominaciones
    const denominaciones = [];
    const denominacionInputs = document.querySelectorAll('.denominacion-input');
    
    denominacionInputs.forEach(input => {
        const cantidad = parseInt(input.value) || 0;
        if (cantidad > 0) {
            denominaciones.push({
                denominacion: parseFloat(input.dataset.denominacion),
                tipo: input.dataset.tipo,
                cantidad: cantidad,
                subtotal: cantidad * parseFloat(input.dataset.denominacion)
            });
        }
    });
    
    // Calcular totales
    const totalBilletes = denominaciones
        .filter(denom => denom.tipo === 'billete')
        .reduce((sum, denom) => sum + denom.subtotal, 0);
    
    const totalMonedas = denominaciones
        .filter(denom => denom.tipo === 'moneda')
        .reduce((sum, denom) => sum + denom.subtotal, 0);
    
    const totalContado = totalBilletes + totalMonedas;
    
    // Crear objeto de arqueo MODIFICADO
    const nuevoArqueo = {
        id: Date.now(),
        fecha,
        quienRealiza,
        quienRevisa,
        turno,
        denominaciones,
        totalBilletes,
        totalMonedas,
        totalContado,
        fechaRegistro: new Date().toISOString()
    };
    
    // Agregar a la lista
    arqueosCaja.unshift(nuevoArqueo);
    
    // Guardar
    guardarDatosArqueo();
    
    // Mostrar confirmación
    alert(`✅ Arqueo guardado correctamente\n📅 ${fecha}\n👤 Realiza: ${quienRealiza}\n👁️ Revisa: ${quienRevisa}\n💰 Total: $${formatNumber(totalContado)}`);
    
    // Regenerar la vista
    generarArqueoCaja();
}

// FUNCIÓN PARA GENERAR PDF DEL ARQUEO
function generarPDFArqueo() {
    const fecha = document.getElementById('arqueo-fecha').value;
    const quienRealiza = document.getElementById('arqueo-realiza').value;
    const quienRevisa = document.getElementById('arqueo-revisa').value;
    const turno = document.getElementById('arqueo-turno').value;
    
    if (!quienRealiza || !quienRevisa) {
        alert('❌ Por favor complete los campos "Quien Realiza" y "Quien Revisa"');
        return;
    }
    
    // Recolectar denominaciones
    const denominaciones = [];
    const denominacionInputs = document.querySelectorAll('.denominacion-input');
    
    denominacionInputs.forEach(input => {
        const cantidad = parseInt(input.value) || 0;
        if (cantidad > 0) {
            denominaciones.push({
                denominacion: parseFloat(input.dataset.denominacion),
                tipo: input.dataset.tipo,
                cantidad: cantidad,
                subtotal: cantidad * parseFloat(input.dataset.denominacion)
            });
        }
    });
    
    // Calcular totales
    const totalBilletes = denominaciones
        .filter(denom => denom.tipo === 'billete')
        .reduce((sum, denom) => sum + denom.subtotal, 0);
    
    const totalMonedas = denominaciones
        .filter(denom => denom.tipo === 'moneda')
        .reduce((sum, denom) => sum + denom.subtotal, 0);
    
    const totalContado = totalBilletes + totalMonedas;
    
    // Crear contenido del PDF
    const pdfContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Arqueo de Caja - ${fecha}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 10px; }
                .empresa { font-size: 24px; font-weight: bold; color: #333; }
                .titulo { font-size: 18px; color: #666; }
                .info-section { margin: 20px 0; }
                .info-row { display: flex; justify-content: space-between; margin: 8px 0; }
                .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                .table th { background-color: #f2f2f2; }
                .total-section { margin-top: 30px; padding: 15px; background-color: #f9f9f9; border-radius: 5px; }
                .firmas { display: flex; justify-content: space-between; margin-top: 60px; }
                .firma { text-align: center; width: 45%; }
                .linea-firma { border-top: 1px solid #333; margin: 40px 0 10px 0; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="empresa">Drag Glamour</div>
                <div class="titulo">ARQUEO DE CAJA</div>
            </div>
            
            <div class="info-section">
                <div class="info-row">
                    <span><strong>Fecha:</strong> ${fecha}</span>
                    <span><strong>Turno:</strong> ${turno}</span>
                </div>
            </div>
            
            <h3>Detalle de Efectivo</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Denominación</th>
                        <th>Cantidad</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${denominaciones.map(denom => `
                        <tr>
                            <td>$${formatNumber(denom.denominacion)}</td>
                            <td>${denom.cantidad}</td>
                            <td>$${formatNumber(denom.subtotal)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="total-section">
                <div class="info-row">
                    <strong>Total Billetes:</strong>
                    <strong>$${formatNumber(totalBilletes)}</strong>
                </div>
                <div class="info-row">
                    <strong>Total Monedas:</strong>
                    <strong>$${formatNumber(totalMonedas)}</strong>
                </div>
                <div class="info-row" style="font-size: 18px; color: #2c3e50;">
                    <strong>TOTAL GENERAL:</strong>
                    <strong>$${formatNumber(totalContado)}</strong>
                </div>
            </div>
            
            <div class="firmas">
                <div class="firma">
                    <div class="linea-firma"></div>
                    <div><strong>${quienRealiza}</strong></div>
                    <div>Quien Realiza</div>
                </div>
                <div class="firma">
                    <div class="linea-firma"></div>
                    <div><strong>${quienRevisa}</strong></div>
                    <div>Quien Revisa</div>
                </div>
            </div>
        </body>
        </html>
    `;
    
    // Abrir ventana para imprimir
    const ventana = window.open('', '_blank');
    ventana.document.write(pdfContent);
    ventana.document.close();
    ventana.print();
}

// Función para generar PDF de arqueo existente
function generarPDFArqueoExistente(index) {
    const arqueo = arqueosCaja[index];
    
    const pdfContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Arqueo de Caja - ${arqueo.fecha}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 10px; }
                .empresa { font-size: 24px; font-weight: bold; color: #333; }
                .titulo { font-size: 18px; color: #666; }
                .info-section { margin: 20px 0; }
                .info-row { display: flex; justify-content: space-between; margin: 8px 0; }
                .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                .table th { background-color: #f2f2f2; }
                .total-section { margin-top: 30px; padding: 15px; background-color: #f9f9f9; border-radius: 5px; }
                .firmas { display: flex; justify-content: space-between; margin-top: 60px; }
                .firma { text-align: center; width: 45%; }
                .linea-firma { border-top: 1px solid #333; margin: 40px 0 10px 0; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="empresa">Drag Glamour</div>
                <div class="titulo">ARQUEO DE CAJA</div>
            </div>
            
            <div class="info-section">
                <div class="info-row">
                    <span><strong>Fecha:</strong> ${arqueo.fecha}</span>
                    <span><strong>Turno:</strong> ${arqueo.turno}</span>
                </div>
            </div>
            
            <h3>Detalle de Efectivo</h3>
            <table class="table">
                <thead>
                    <tr>
                        <th>Denominación</th>
                        <th>Cantidad</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${arqueo.denominaciones.map(denom => `
                        <tr>
                            <td>$${formatNumber(denom.denominacion)}</td>
                            <td>${denom.cantidad}</td>
                            <td>$${formatNumber(denom.subtotal)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="total-section">
                <div class="info-row">
                    <strong>Total Billetes:</strong>
                    <strong>$${formatNumber(arqueo.totalBilletes)}</strong>
                </div>
                <div class="info-row">
                    <strong>Total Monedas:</strong>
                    <strong>$${formatNumber(arqueo.totalMonedas)}</strong>
                </div>
                <div class="info-row" style="font-size: 18px; color: #2c3e50;">
                    <strong>TOTAL GENERAL:</strong>
                    <strong>$${formatNumber(arqueo.totalContado)}</strong>
                </div>
            </div>
            
            <div class="firmas">
                <div class="firma">
                    <div class="linea-firma"></div>
                    <div><strong>${arqueo.quienRealiza}</strong></div>
                    <div>Quien Realiza</div>
                </div>
                <div class="firma">
                    <div class="linea-firma"></div>
                    <div><strong>${arqueo.quienRevisa}</strong></div>
                    <div>Quien Revisa</div>
                </div>
            </div>
        </body>
        </html>
    `;
    
    // Abrir ventana para imprimir
    const ventana = window.open('', '_blank');
    ventana.document.write(pdfContent);
    ventana.document.close();
    ventana.print();
}

// Función para ver detalle de arqueo
function verDetalleArqueo(index) {
    const arqueo = arqueosCaja[index];
    
    // Calcular totales para el detalle
    const totalBilletes = arqueo.denominaciones
        .filter(denom => denom.tipo === 'billete')
        .reduce((sum, denom) => sum + denom.subtotal, 0);
    
    const totalMonedas = arqueo.denominaciones
        .filter(denom => denom.tipo === 'moneda')
        .reduce((sum, denom) => sum + denom.subtotal, 0);
    
    const detalleHtml = `
        <div class="detalle-arqueo">
            <div class="detalle-header">
                <h4>Detalle del Arqueo - ${arqueo.fecha}</h4>
                <button class="close-btn" onclick="cerrarDetalleArqueo()">×</button>
            </div>
            
            <div class="detalle-content">
                <div class="detalle-info">
                    <div class="info-item">
                        <span>Responsable:</span>
                        <span>${arqueo.quienRealiza}</span>
                    </div>
                    <div class="info-item">
                        <span>Revisa:</span>
                        <span>${arqueo.quienRevisa}</span>
                    </div>
                    <div class="info-item">
                        <span>Turno:</span>
                        <span>${arqueo.turno}</span>
                    </div>
                    <div class="info-item destacado">
                        <span>Total Contado:</span>
                        <span style="font-weight: 700; color: var(--soft-pink);">$${formatNumber(arqueo.totalContado)}</span>
                    </div>
                </div>
                
                <h5>💵 Billetes</h5>
                <div class="table-container">
                    <table class="report-table">
                        <thead>
                            <tr>
                                <th>Denominación</th>
                                <th>Cantidad</th>
                                <th class="text-right">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${arqueo.denominaciones.filter(denom => denom.tipo === 'billete').map(denom => `
                                <tr>
                                    <td>$${formatNumber(denom.denominacion)}</td>
                                    <td>${denom.cantidad}</td>
                                    <td class="text-right">$${formatNumber(denom.subtotal)}</td>
                                </tr>
                            `).join('')}
                            ${arqueo.denominaciones.filter(denom => denom.tipo === 'billete').length > 0 ? `
                            <tr class="total-row">
                                <td colspan="2"><strong>Total Billetes</strong></td>
                                <td class="text-right"><strong>$${formatNumber(totalBilletes)}</strong></td>
                            </tr>
                            ` : '<tr><td colspan="3" class="text-center">No hay billetes</td></tr>'}
                        </tbody>
                    </table>
                </div>
                
                <h5>🪙 Monedas</h5>
                <div class="table-container">
                    <table class="report-table">
                        <thead>
                            <tr>
                                <th>Denominación</th>
                                <th>Cantidad</th>
                                <th class="text-right">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${arqueo.denominaciones.filter(denom => denom.tipo === 'moneda').map(denom => `
                                <tr>
                                    <td>$${formatNumber(denom.denominacion)}</td>
                                    <td>${denom.cantidad}</td>
                                    <td class="text-right">$${formatNumber(denom.subtotal)}</td>
                                </tr>
                            `).join('')}
                            ${arqueo.denominaciones.filter(denom => denom.tipo === 'moneda').length > 0 ? `
                            <tr class="total-row">
                                <td colspan="2"><strong>Total Monedas</strong></td>
                                <td class="text-right"><strong>$${formatNumber(totalMonedas)}</strong></td>
                            </tr>
                            ` : '<tr><td colspan="3" class="text-center">No hay monedas</td></tr>'}
                        </tbody>
                    </table>
                </div>
                
                <div class="resumen-final" style="background: linear-gradient(135deg, var(--pastel-pink), var(--lavender-blush)); padding: 1.5rem; border-radius: var(--border-radius-sm); margin-top: 1.5rem;">
                    <div class="resumen-item" style="font-size: 1.1rem;">
                        <span><strong>Total General:</strong></span>
                        <span style="font-weight: 700; color: var(--soft-pink); font-size: 1.3rem;">$${formatNumber(arqueo.totalContado)}</strong></span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Crear overlay para el detalle
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.innerHTML = detalleHtml;
    document.body.appendChild(overlay);
}

// Función para cerrar detalle de arqueo
function cerrarDetalleArqueo() {
    const overlay = document.querySelector('.overlay');
    if (overlay) {
        overlay.remove();
    }
}

// Función para eliminar arqueo
function eliminarArqueo(index) {
    if (confirm('¿Estás seguro de que quieres eliminar este arqueo? Esta acción no se puede deshacer.')) {
        arqueosCaja.splice(index, 1);
        guardarDatosArqueo();
        generarArqueoCaja();
        alert('✅ Arqueo eliminado correctamente');
    }
}

// Cargar datos de arqueo al inicializar
cargarDatosArqueo();

// Navegación entre secciones
document.addEventListener('DOMContentLoaded', () => {
    // Cargar datos primero
    cargarDatos();
    
    // Inicializar interfaz
    renderSelectOptions();
    renderBalance();
    renderHistory();
    actualizarEstadisticasFooter();
    
    // Configurar navegación
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos los botones y secciones
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            button.classList.add('active');
            
            // Mostrar sección correspondiente
            const sectionId = button.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');
        });
    });
    
    // Configurar el formulario
    const transactionForm = document.getElementById('transaction-form');
    if (transactionForm) {
        transactionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const fecha = document.getElementById('fecha').value;
            const cuenta = document.getElementById('cuenta').value;
            const cargo = parseFloat(document.getElementById('cargo').value) || 0;
            const abono = parseFloat(document.getElementById('abono').value) || 0;
            const concepto = document.getElementById('concepto').value.trim() || 'Sin concepto';

            // Validaciones
            if (!fecha) {
                alert('❌ Por favor seleccione una fecha');
                return;
            }
            
            if (!cuenta) {
                alert('❌ Por favor seleccione una cuenta');
                return;
            }
            
            if (cargo <= 0 && abono <= 0) {
                alert('❌ Debe ingresar un cargo o un abono');
                return;
            }
            
            if (cargo > 0 && abono > 0) {
                alert('❌ No puede ingresar cargo y abono simultáneamente');
                return;
            }

            // Encontrar la cuenta para determinar el tipo
            const cuentaData = findAccountByName(cuenta);
            if (!cuentaData) {
                alert('❌ Cuenta no encontrada en el catálogo');
                return;
            }

            const tipoCuenta = cuentaData.tipo;

            // Actualizar saldo según el tipo de cuenta
            if (tipoCuenta === 'Activo' || tipoCuenta === 'Gasto') {
                saldosCuentas[cuenta] = (saldosCuentas[cuenta] || 0) + (cargo - abono);
            } else if (tipoCuenta === 'Pasivo' || tipoCuenta === 'Capital Contable' || tipoCuenta === 'Ingreso') {
                saldosCuentas[cuenta] = (saldosCuentas[cuenta] || 0) + (abono - cargo);
            }

            // Agregar transacción
            transacciones.push({ fecha, cuenta, cargo, abono, concepto });

            // Guardar y actualizar
            guardarDatos();
            renderBalance();
            renderHistory();

            // Mostrar confirmación
            alert(`✅ Transacción agregada correctamente\n💰 ${cuenta}: $${formatNumber(cargo > 0 ? cargo : abono)}`);

            e.target.reset();
            
            // Establecer fecha actual por defecto
            document.getElementById('fecha').valueAsDate = new Date();
        });
        
        // Establecer fecha actual por defecto
        document.getElementById('fecha').valueAsDate = new Date();
    }
    
    console.log('💄 Drag Glamour - Sistema contable mágico inicializado:', {
        transacciones: transacciones.length,
        cuentas: catalogoCuentas.length,
        arqueos: arqueosCaja.length,
        desdeAlmacenamiento: localStorage.getItem(STORAGE_KEYS.TRANSACCIONES) !== null
    });
});

// Agregar botón para cargar datos de ejemplo en la interfaz
document.addEventListener('DOMContentLoaded', function() {
    // Agregar botón de datos de ejemplo al header de transacciones
    const sectionHeader = document.querySelector('#registro .section-header');
    if (sectionHeader) {
        const exampleButton = document.createElement('button');
        exampleButton.className = 'action-btn secondary';
        exampleButton.innerHTML = '<span>📋 Cargar Ejemplo</span>';
        exampleButton.onclick = cargarDatosEjemplo;
        
        const sectionActions = sectionHeader.querySelector('.section-actions');
        if (sectionActions) {
            sectionActions.appendChild(exampleButton);
        }
    }
});