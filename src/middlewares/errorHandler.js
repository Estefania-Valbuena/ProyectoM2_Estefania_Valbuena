function errorHandler(err, req, res, next) {
  if (err.statusCode) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err.code === '23505') {
    return res.status(400).json({ error: 'El correo electrónico ya está registrado.' });
  }

  if (err.code === '22P02') {
    return res.status(400).json({ error: 'El parámetro ID debe ser un número entero válido.' });
  }

  if (err.code === '23503') {
    return res.status(400).json({ error: 'El author_id especificado no existe.' });
  }

  console.error(err);
  return res.status(500).json({ error: 'Error interno del servidor.' });
}

module.exports = errorHandler;
