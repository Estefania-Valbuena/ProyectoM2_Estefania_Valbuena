const pool = require('../config/db');

async function getAllPosts() {
  const { rows } = await pool.query(
    `SELECT p.id, p.author_id, a.name AS author_name, p.title, p.content, p.published, p.created_at
     FROM posts p
     JOIN authors a ON a.id = p.author_id
     ORDER BY p.id ASC`
  );
  return rows;
}

async function getPostById(id) {
  const { rows } = await pool.query(
    `SELECT p.id, p.author_id, a.name AS author_name, p.title, p.content, p.published, p.created_at
     FROM posts p
     JOIN authors a ON a.id = p.author_id
     WHERE p.id = $1`,
    [id]
  );
  if (rows.length === 0) {
    const err = new Error('Post no encontrado.');
    err.statusCode = 404;
    throw err;
  }
  return rows[0];
}

async function getPostsByAuthorId(authorId) {
  const { rows } = await pool.query(
    `SELECT p.id, p.author_id, a.name AS author_name, p.title, p.content, p.published, p.created_at
     FROM posts p
     JOIN authors a ON a.id = p.author_id
     WHERE p.author_id = $1
     ORDER BY p.id ASC`,
    [authorId]
  );
  return rows;
}

async function createPost({ author_id, title, content, published = false }) {
  if (!author_id || !title || !content) {
    const err = new Error('Los campos author_id, title y content son obligatorios.');
    err.statusCode = 400;
    throw err;
  }

  const { rows } = await pool.query(
    `INSERT INTO posts (author_id, title, content, published)
     VALUES ($1, $2, $3, $4)
     RETURNING id, author_id, title, content, published, created_at`,
    [author_id, title.trim(), content.trim(), Boolean(published)]
  );
  return rows[0];
}

async function updatePost(id, { title, content, published }) {
  const current = await getPostById(id);

  const nextTitle = title !== undefined ? title.trim() : current.title;
  const nextContent = content !== undefined ? content.trim() : current.content;
  const nextPublished = published !== undefined ? Boolean(published) : current.published;

  if (!nextTitle || !nextContent) {
    const err = new Error('Los campos title y content no pueden quedar vacíos.');
    err.statusCode = 400;
    throw err;
  }

  const { rows } = await pool.query(
    `UPDATE posts
     SET title = $1, content = $2, published = $3
     WHERE id = $4
     RETURNING id, author_id, title, content, published, created_at`,
    [nextTitle, nextContent, nextPublished, id]
  );
  return rows[0];
}

async function deletePost(id) {
  const { rows } = await pool.query(
    'DELETE FROM posts WHERE id = $1 RETURNING id, title',
    [id]
  );
  if (rows.length === 0) {
    const err = new Error('Post no encontrado.');
    err.statusCode = 404;
    throw err;
  }
  return rows[0];
}

module.exports = {
  getAllPosts,
  getPostById,
  getPostsByAuthorId,
  createPost,
  updatePost,
  deletePost,
};
