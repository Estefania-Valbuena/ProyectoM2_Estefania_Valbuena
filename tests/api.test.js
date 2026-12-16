const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/config/db');

describe('MiniBlog API', () => {
  afterAll(async () => {
    await pool.end();
  });

  test('GET /health responde 200 y estado ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
  });

  test('GET en ruta inexistente responde 404', async () => {
    const res = await request(app).get('/ruta-que-no-existe');
    expect(res.statusCode).toBe(404);
  });

  test('POST /authors crea un autor, GET /authors/:id lo obtiene y DELETE lo limpia', async () => {
    const emailUnico = `polo.test.${Date.now()}@correo.com`;

    const creado = await request(app)
      .post('/authors')
      .send({
        name: 'Autor Prueba',
        email: emailUnico,
        bio: 'Bio de prueba',
      });

    expect(creado.statusCode).toBe(201);
    expect(creado.body).toHaveProperty('id');

    const autorId = creado.body.id;

    const obtenido = await request(app).get(`/authors/${autorId}`);
    expect(obtenido.statusCode).toBe(200);
    expect(obtenido.body.id).toBe(autorId);

    const eliminado = await request(app).delete(`/authors/${autorId}`);
    expect(eliminado.statusCode).toBe(200);
  });

  test('POST /authors sin datos obligatorios responde 400', async () => {
    const res = await request(app).post('/authors').send({ name: '' });
    expect(res.statusCode).toBe(400);
  });

  test('POST /posts crea un post para un autor y se limpia al borrar el autor', async () => {
    const emailUnico = `post.test.${Date.now()}@correo.com`;

    const autorRes = await request(app)
      .post('/authors')
      .send({
        name: 'Autor Para Post',
        email: emailUnico,
        bio: 'Autor temporal',
      });

    expect(autorRes.statusCode).toBe(201);
    const authorId = autorRes.body.id;

    const postRes = await request(app)
      .post('/posts')
      .send({
        author_id: authorId,
        title: 'Título de prueba',
        content: 'Contenido de prueba',
        published: true,
      });

    expect(postRes.statusCode).toBe(201);
    expect(postRes.body).toHaveProperty('id');

    const detallePost = await request(app).get(`/posts/${postRes.body.id}`);
    expect(detallePost.statusCode).toBe(200);

    await request(app).delete(`/authors/${authorId}`);
  });

  test('DELETE /authors/:id inexistente responde 404', async () => {
    const res = await request(app).delete('/authors/999999');
    expect(res.statusCode).toBe(404);
  });

  test('GET /posts y GET /posts/author/:authorId responden 200', async () => {
    const emailUnico = `list.post.${Date.now()}@correo.com`;

    const autorRes = await request(app)
      .post('/authors')
      .send({
        name: 'Autor Listado',
        email: emailUnico,
        bio: 'Bio listado',
      });

    expect(autorRes.statusCode).toBe(201);
    const authorId = autorRes.body.id;

    const postRes = await request(app)
      .post('/posts')
      .send({
        author_id: authorId,
        title: 'Post inicial',
        content: 'Contenido inicial',
        published: false,
      });

    expect(postRes.statusCode).toBe(201);

    const todos = await request(app).get('/posts');
    expect(todos.statusCode).toBe(200);
    expect(Array.isArray(todos.body)).toBe(true);

    const porAutor = await request(app).get(`/posts/author/${authorId}`);
    expect(porAutor.statusCode).toBe(200);
    expect(porAutor.body.length).toBe(1);

    await request(app).delete(`/authors/${authorId}`);
  });

  test('PUT /posts/:id actualiza un post existente y responde 200', async () => {
    const emailUnico = `update.post.${Date.now()}@correo.com`;

    const autorRes = await request(app)
      .post('/authors')
      .send({
        name: 'Autor Update',
        email: emailUnico,
        bio: 'Bio update',
      });

    expect(autorRes.statusCode).toBe(201);
    const authorId = autorRes.body.id;

    const postRes = await request(app)
      .post('/posts')
      .send({
        author_id: authorId,
        title: 'Borrador',
        content: 'Texto original',
        published: false,
      });

    expect(postRes.statusCode).toBe(201);
    const postId = postRes.body.id;

    const actualizado = await request(app)
      .put(`/posts/${postId}`)
      .send({
        title: 'Publicado',
        published: true,
      });

    expect(actualizado.statusCode).toBe(200);
    expect(actualizado.body.title).toBe('Publicado');
    expect(actualizado.body.published).toBe(true);

    await request(app).delete(`/authors/${authorId}`);
  });

  test('GET /posts/:id inexistente responde 404 y POST /posts con author_id inexistente responde 400', async () => {
    const noExiste = await request(app).get('/posts/999999');
    expect(noExiste.statusCode).toBe(404);

    const autorInvalido = await request(app)
      .post('/posts')
      .send({
        author_id: 999999,
        title: 'Post huérfano',
        content: 'Sin autor válido',
      });

    expect(autorInvalido.statusCode).toBe(400);
  });
});
