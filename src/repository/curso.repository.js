import db from "../config/database.js";

db.run(`
    CREATE TABLE IF NOT EXISTS curso(
        id_curso INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        area TEXT NOT NULL,
        nivel TEXT NOT NULL,
        modalidade TEXT NOT NULL
    )
`);

function createCursoRepository(novoCurso) {
    return new Promise((resolve, reject) => {
        const {
            nome,
            area,
            nivel,
            modalidade
        } = novoCurso;

        db.run(
            `INSERT INTO curso(nome, area, nivel, modalidade)
            VALUES(?,?,?,?)`,
            [nome, area, nivel, modalidade],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        novoCurso
                });
                }
            }
        )
    });
}
function findAllCursoRepository() {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM curso`,
            [],
            (error, rows) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(rows);
                }
            }
        );
    });
}

function findCursoByIdRepository(id_curso) {
    return new Promise((resolve, reject) => {
        db.get(
            `SELECT 
                * 
            FROM curso
            WHERE id_curso = ?`,
            [id_curso],
            (error, row) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(row);
                }
            }
        );
    });
}

function updateCursoRepository(id_curso, curso) {
    return new Promise((resolve, reject) => {

        const {
            nome,
            area,
            nivel,
            modalidade            
        } = curso;

        db.run(
            `UPDATE curso
            SET nome = ?,      
                area = ?,
                nivel = ?,
                modalidade = ?
            WHERE id_curso = ?`,
            [nome, area, nivel, modalidade, id_curso],
            (error) => {
                if (error) {
                    reject(error);
                }else {
                    resolve({
                        id: this.lastID,
                        nome,      
                        area,
                        nivel,
                        modalidade
                    });
                }
            }
        )
    });
}

function deleteCursoRepository(id_curso) {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM curso
            WHERE id_curso = ?`,
            [id_curso],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        message: "Curso excluído com sucesso"
                    });
                }
            }
        );
    });
}

export default {
    createCursoRepository,
    findAllCursoRepository,
    findCursoByIdRepository,
    updateCursoRepository,
    deleteCursoRepository
}
