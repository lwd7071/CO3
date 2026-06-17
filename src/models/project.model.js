const findMany = async (db) => {
  const sql = 'SELECT * FROM projects ORDER BY id DESC';
  const [rows] = await db.query(sql);
  return rows;
};

const findById = async (db, id) => {
  const sql = 'SELECT * FROM projects WHERE id = ? LIMIT 1';
  const [rows] = await db.query(sql, [id]);
  return rows[0] || null;
};

const create = async (db, projectData) => {
  const sql = `
    INSERT INTO projects (name, description, tech_stack, github_link, thumbnail)
    VALUES (?, ?, ?, ?, ?)
  `;
  const params = [
    projectData.name,
    projectData.description || null,
    projectData.tech_stack || null,
    projectData.github_link || null,
    projectData.thumbnail || null
  ];

  const [result] = await db.query(sql, params);
  return result.insertId;
};

const update = async (db, id, projectData) => {
  const fields = [];
  const params = [];

  Object.keys(projectData).forEach(key => {
    if (projectData[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(projectData[key]);
    }
  });

  if (fields.length === 0) return 0;

  const sql = `UPDATE projects SET ${fields.join(', ')} WHERE id = ?`;
  params.push(id);

  const [result] = await db.query(sql, params);
  return result.affectedRows;
};

const deleteById = async (db, id) => {
  const sql = 'DELETE FROM projects WHERE id = ?';
  const [result] = await db.query(sql, [id]);
  return result.affectedRows;
};

module.exports = {
  findMany,
  findById,
  create,
  update,
  deleteById
};
