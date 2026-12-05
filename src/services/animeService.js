import Anime from "../models/Anime.js";

class AnimeService {
    async getAnimeById(id) {
        return await Anime.fetchById(id);
    }
}
export default new AnimeService();