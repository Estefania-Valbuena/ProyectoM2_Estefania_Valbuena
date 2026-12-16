INSERT INTO authors (name, email, bio)
VALUES
  ('Camila Rojas', 'camila@devspark.io', 'Backend developer y escritora técnica.'),
  ('Mateo Gómez', 'mateo@devspark.io', 'Explorando arquitectura web y bases de datos.')
ON CONFLICT (email) DO NOTHING;

INSERT INTO posts (author_id, title, content, published)
VALUES
  (1, 'Primeros pasos con Express y pg', 'Hoy conectamos Express a PostgreSQL usando Pool y consultas parametrizadas.', true),
  (1, 'Borrador sobre índices SQL', 'Notas sobre cuándo crear índices en claves foráneas.', false),
  (2, 'Diseño de APIs REST limpias', 'Buenas prácticas de códigos HTTP y manejo de errores.', true)
ON CONFLICT DO NOTHING;
