const findMany = async (db, { page = 1, limit = 10 }) => {
  const offset = (page - 1) * limit;
  const sql = 'SELECT * FROM posts ORDER BY created_at DESC LIMIT ? OFFSET ?';
  const [rows] = await db.query(sql, [limit, offset]);
  return rows;
};

const countMany = async (db) => {
  const sql = 'SELECT COUNT(*) as count FROM posts';
  const [rows] = await db.query(sql);
  return rows[0].count;
};

const findBySlug = async (db, slug) => {
  const sql = 'SELECT * FROM posts WHERE slug = ? LIMIT 1';
  const [rows] = await db.query(sql, [slug]);
  return rows[0] || null;
};

const findById = async (db, id) => {
  const sql = 'SELECT * FROM posts WHERE id = ? LIMIT 1';
  const [rows] = await db.query(sql, [id]);
  return rows[0] || null;
};

const create = async (db, postData) => {
  const sql = `
    INSERT INTO posts (title, slug, content, excerpt, thumbnail_url)
    VALUES (?, ?, ?, ?, ?)
  `;
  const params = [
    postData.title,
    postData.slug,
    postData.content,
    postData.excerpt || null,
    postData.thumbnail_url || null
  ];

  const [result] = await db.query(sql, params);
  return result.insertId;
};

const update = async (db, id, postData) => {
  const fields = [];
  const params = [];

  Object.keys(postData).forEach(key => {
    if (postData[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(postData[key]);
    }
  });

  if (fields.length === 0) return 0;

  const sql = `UPDATE posts SET ${fields.join(', ')} WHERE id = ?`;
  params.push(id);

  const [result] = await db.query(sql, params);
  return result.affectedRows;
};

const deleteById = async (db, id) => {
  const sql = 'DELETE FROM posts WHERE id = ?';
  const [result] = await db.query(sql, [id]);
  return result.affectedRows;
};

module.exports = {
  findMany,
  countMany,
  findBySlug,
  findById,
  create,
  update,
  deleteById
};
