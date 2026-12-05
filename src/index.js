import logger from "./Logger.js";
import TenraiClient from "./TenraiClient.js";
import Anime from "./models/Anime.js";
import Manga from "./models/Manga.js";


var client = new TenraiClient();

logger.log("Starting app...");

var cowboyBebop = await Anime.fetchById(1);
var berserk = await Manga.fetchById(2);

await client.get("/anime/1");

logger.log("Finished setup");

console.log(`${logger.count} total logs`);
logger.logs.map((log) => console.log(`${log.message}`));

console.log(`index.js client request count: ${client.requestCount}`);


// const logger1 = new Logger();
// const logger2 = new Logger();
// const logger3 = new Logger();

// console.log(logger1 === logger2); 
// console.log(logger2 === logger3);

>>>>>>> design-patterns
