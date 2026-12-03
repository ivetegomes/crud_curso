import cursoRepository from "../repository/curso.repository.js";

async function createCursoService(novoCurso) {
    const cursoSalvo  = await cursoRepository.createCursoRepository(novoCurso);

    if (!cursoSalvo) {
        throw new Error("Erro ao criar novo curso!");
    }

    return cursoSalvo;
}
async function findAllCursoService() {
    const cursos = await cursoRepository.findAllCursoRepository();
    return cursos;
}

async function findCursoByIdService(id) {
    const curso = await cursoRepository.findCursoByIdRepository(id_curso);

    if (!curso) {
        throw new Error("Curso não encontrado!");
    }
    
    return curso;
}

async function updateCursoService(id, novoCurso) {
    const curso = await cursoRepository.findCursoByIdRepository(id);

    if (!curso) {
        throw new Error("Curso não encontrado!");
    }

    const cursoAtualizado = await cursoRepository.updateCursoRepository(id_curso, novoCurso);

    if (!cursoAtualizado) {
        throw new Error("Erro ao atualizar o curso!");
    }
    
    return cursoAtualizado;
}

async function deleteCursoService(id) {
    const curso = await cursoRepository.findCursoByIdRepository(id);

    if (!curso) {
        throw new Error("Curso não encontrado!");
    }

    const mensagemRetorno =  await cursoRepository.deleteCursoRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar curso!");
    }

    return mensagemRetorno;
}

export default {
    createCursoService,
    findAllCursoService,
    findCursoByIdService,
    updateCursoService,
    deleteCursoService
}