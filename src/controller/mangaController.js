import mangaService from "../services/mangaService.js";
import {
  successResponse,
  errorResponse
} from "../utils/apiResponse.js";

class MangaController {
    async getMangaById(req, res, next) {
        try{
            const id = Number(req.params.id);
            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json(errorResponse("Invalid manga ID"));
            }
            const manga = await mangaService.getMangaById(id);
            return res.status(200).json(successResponse(manga, "Manga retrieved successfully"));
        }catch(error) {
            next(error);
        }
    }
}
export default new MangaController();