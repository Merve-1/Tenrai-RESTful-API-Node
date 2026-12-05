import {Router } from "express";
import animeController from "../controller/animeController.js";

const router = Router();

/**
 * @swagger
 * /api/anime/{id}:
 *   get:
 *     summary: Get anime by ID
 *     tags: [Anime]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the anime to retrieve
 *     responses:
 *       200:
 *         description: A single anime object
 *       404:
 *         description: Anime not found
 *       500: 
 *        description: Internal server error
 */
router.get("/:id", (req,res,next) => animeController.getAnimeById(req,res,next));

export default router;