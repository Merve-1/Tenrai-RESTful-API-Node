import Manga from "../models/Manga.js";

class MangaService {
    async getMangaById(id) {
        return await Manga.fetchById(id);
    }
}
export default new MangaService();