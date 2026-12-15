import request from 'supertest';
import app from '../src/app';

describe('GET /tareas', () => {
    it('Debe devolver una lista de tareas', async () => {
        const response = await request(app).get('/tareas');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0]).toHaveProperty('id');
        expect(response.body[0]).toHaveProperty('titulo');
        expect(response.body[0]).toHaveProperty('completada');
    });
});

describe('POST /tareas', () => {

    it('Debe crear una tarea correctamente', async () => {
        const respuesta = await request(app)
            .post('/tareas')
            .send({
                titulo: 'Estudiar Jest',
                descripcion: 'Practicar pruebas unitarias'
            });

        expect(respuesta.status).toBe(201);
        expect(respuesta.body.titulo).toBe('Estudiar Jest');
    });

    it('Debe rechazar una tarea incompleta', async () => {
        const respuesta = await request(app)
            .post('/tareas')
            .send({
                titulo: 'Estudiar Jest'
            });

        expect(respuesta.status).toBe(400);
    });

});