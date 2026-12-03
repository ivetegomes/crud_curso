import cursoService from "../services/curso.service.js";

async function createCursoController(request, response) {
    const novoCurso = request.body;

    try {
        const cursoSalvo = await cursoService.createCursoService(novoCurso);

        response.status(201).send(cursoSalvo);
    } catch(error) {
        response.status(400).send(error.message);
    }
}
async function findAllCursoController(request, response) {
    try {
        const curso = await cursoService.findAllCursoService();
        response.status(200).send({curso});
    } catch(error) {
        response.status(404).send(error.message);
    }
}

async function findCursoByIdController(request, response) {

    const {id_curso} = request.params;

    try {
        const curso = await cursoService.findCursoByIdService(id_curso);
        response.status(200).send({curso});
    } catch(error) {
        response.status(404).send(error.message);
    }
}

async function updateCursoController(request, response) {
    
    const {id_curso} = request.params;
    const novoCurso = request.body;

    try {
        const curso = await cursoService.updateCursoService(id_curso, novoCurso);
        response.status(200).send({curso});
    } catch(error) {
        response.status(400).send(error.message);
    }

}

async function deleteCursoController(request, response) {
    
    const {id_curso} = request.params;

    try {
        const retorno = await cursoService.deleteCursoService(id_curso);
        response.status(200).send({retorno});
    } catch(error) {
        response.status(400).send(error.message);
    }

}

export default {
    createCursoController,
    findAllCursoController,
    findCursoByIdController,
    updateCursoController,
    deleteCursoController
}