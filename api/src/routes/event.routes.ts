import { Router } from "express";
import { EventController } from "../controllers/event.controller";

const router = Router();
const controller = new EventController();

router.post("/events", (req, res) => controller.create(req, res));

export default router;
