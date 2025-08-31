import express from "express";
import { getallnotes } from "../Controllers/Notescontroller.js";
import { createnotes } from "../Controllers/Notescontroller.js";
import { updatenote } from "../Controllers/Notescontroller.js";
import { deletenote } from "../Controllers/Notescontroller.js";
import { getnotebyid } from "../Controllers/Notescontroller.js";
const router= express.Router();

router.get("/", getallnotes);
router.get("/:id", getnotebyid);
router.post("/", createnotes);
router.put("/:id",updatenote);
router.delete("/:id",deletenote)

export default router;