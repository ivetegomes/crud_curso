import cursoController from "../controller/curso.controller.js";
import { Router } from "express";

const cursoRouter = Router();

cursoRouter.post("/curso", cursoController.createCursoController);

cursoRouter.get("/curso", cursoController.findAllCursoController);

cursoRouter.get("/curso/:id_curso", cursoController.findCursoByIdController);

cursoRouter.put("/curso/:id_curso", cursoController.updateCursoController);

cursoRouter.delete("/curso/:id_curso", cursoController.deleteCursoController);


export default cursoRouter;

