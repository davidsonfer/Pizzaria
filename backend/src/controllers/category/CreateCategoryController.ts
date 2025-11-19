import { Request, Response, NextFunction } from 'express'
import { CreateCategoryService } from '../../services/category/CreateCategoryService'

class CreateCategoryController{
    async handle(req: Request, res: Response, next: NextFunction){
        const { name } = req.body

        const createCategoryservice = new CreateCategoryService()

        const category = await createCategoryservice.execute({
            name
        })

        return res.json(category)
    }
}


export { CreateCategoryController }

// --- ROTAS DE CATEGORIAS ---