// CAPA3:ACCESO A DATOS
export class RepositorioProductos {
    constructor() {
        this.productos = [
            { id: 1, nombre: "Laptop Gamer", precio: 1000 },
            { id: 2, nombre: "Mouse", precio: 20 },
            { id: 3, nombre: "Monitor", precio: 300 }
        ];
    }

    buscarPorId(id) {
        // Simula consulta a base de datos
        return this.productos.find(p => p.id === parseInt(id));
    }
}