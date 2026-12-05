import animeService from "../services/animeService.js";
import {
  successResponse,
  errorResponse
} from "../utils/apiResponse.js";
class AnimeController {
    async getAnimeById(req, res, next) {
        try{
            const id = Number(req.params.id);
            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json(errorResponse("Invalid anime ID"));
            
        }
        const anime = await animeService.getAnimeById(id);

        return res.status(200).json(successResponse(anime, "Anime retrieved successfully"));
    


        } catch(error) {
            next(error);
        }
    }
}
export default new AnimeController();