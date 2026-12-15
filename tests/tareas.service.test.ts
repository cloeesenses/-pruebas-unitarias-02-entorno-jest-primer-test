import {
    obtenerTodasLasTareas,
    crearTarea,
    limpiarTareas,
} from "../src/services/tareas.service";

describe("Servicio de tareas", () => {

    beforeEach(() => {
        limpiarTareas();
    });

    it("Debe comenzar sin tareas", () => {
        expect(obtenerTodasLasTareas()).toEqual([]);
    });

    it("Debe crear una tarea correctamente", () => {
        const tarea = crearTarea({
            titulo: "Estudiar Jest",
            descripcion: "Practicar pruebas unitarias",
            completada: false,
        });

        expect(tarea.id).toBe(1);
        expect(obtenerTodasLasTareas()).toHaveLength(1);
    });
});