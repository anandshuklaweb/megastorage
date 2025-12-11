import express from "express";
import validateIdMiddleware from "../middlewares/validateIdMiddleware.js";

import {
  createDirectory,
  deleteDirectory,
  getDirectory,
  renameDirectory,
} from "../controllers/directoryController.js";

const router = express.Router();

// Route to get a directory
router.param("parentDirId", validateIdMiddleware);
router.param("id", validateIdMiddleware);

// Route to get a directory
router.get("/:id?", getDirectory);

// Route to create a directory
router.post("/:parentDirId?", createDirectory);

// Route to rename a directory
router.patch("/:id", renameDirectory);

// Route to delete a directory
router.delete("/:id", deleteDirectory);

export default router;
