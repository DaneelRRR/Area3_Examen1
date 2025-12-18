// CAPA1: PRESENTACION
import { GestorVentas } from '../Dominio/logica.js';

const btn = document.getElementById('btnComprar');
const divRes = document.getElementById('divResultado');

btn.addEventListener('click', () => {
    const id = document.getElementById('txtId').value;
    const cant = document.getElementById('txtCantidad').value;

    // Instanciamos la Capa de Negocio
    const gestor = new GestorVentas();
    const resultado = gestor.calcularTotal(id, cant);

    // Mostramos resultados
    divRes.style.display = 'block';
    
    if (resultado.error) {
        divRes.style.color = 'red';
        divRes.innerHTML = `<strong>Error:</strong> ${resultado.error}`;
    } else {
        divRes.style.color = 'black';
        divRes.innerHTML = `
            <strong>Producto:</strong> ${resultado.nombre}<br>
            <strong>Total a Pagar:</strong> $${resultado.total}<br>
            <small style="color:green">${resultado.nota} (Ahorraste $${resultado.ahorro})</small>
        `;
    }
});