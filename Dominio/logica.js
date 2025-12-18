// CAPA2: Logica de Negocio
import { RepositorioProductos } from '../AccesoDatos/repositorio.js';

export class GestorVentas {
    calcularTotal(idProducto, cantidad) {
        const repo = new RepositorioProductos();
        const producto = repo.buscarPorId(idProducto);

        if (!producto) {
            return { error: "El producto no existe." };
        }

        let subtotal = producto.precio * cantidad;
        let descuento = 0;
        let mensaje = "No aplica descuento.";

        // Si compra mas de 500, obtiene 10% de descuento
        if (subtotal > 500) {
            descuento = subtotal * 0.10;
            mensaje = "¡Descuento del 10% aplicado!";
        }

        return {
            nombre: producto.nombre,
            precioUnitario: producto.precio,
            total: subtotal - descuento,
            ahorro: descuento,
            nota: mensaje
        };
    }
}