import { Response, Request } from 'express'
import { ListCategoryService } from '../../services/category/ListCategoryService'

class ListCategorycontroller{
    async handle(req: Request, res: Response){

        const listCategoryService = new ListCategoryService()

        const category = await listCategoryService.execute()

        return res.json(category)

    }
}


export { ListCategorycontroller }