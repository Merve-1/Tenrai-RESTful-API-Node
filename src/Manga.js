import Logger from "./Logger.js";
import TenraiClient from "./TenraiClient.js";


var client = new TenraiClient();
var logger = new Logger();


class Manga {
    constructor(data){
        this.id = data.mal_id;
        this.title = data.title;
        this.chapters = data.chapters;
        this.score = data.score;
        logger.log(`New Manga: ${this.title} has ${this.chapters} chapters and a score of ${this.score}`);
    }
    static async fetchById(id){
        const data = await client.get(`/manga/${id}`);
        return new Manga(data);
    }
}
export default Manga;