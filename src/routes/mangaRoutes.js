import {Router } from "express";
import mangaController from "../controller/mangaController.js";

const router = Router();

/**
 * @swagger
 * /api/manga/{id}:
 *   get:
 *     summary: Get manga by ID
 *     tags: [Manga]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the manga to retrieve
 *     responses:
 *       200:
 *         description: A single manga object
 *       404:
 *         description: Manga not found
 *       500: 
 *        description: Internal server error
 */
router.get("/:id", (req,res,next) => mangaController.getMangaById(req,res,next));

export default router;