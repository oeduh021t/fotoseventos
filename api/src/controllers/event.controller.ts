import { Request, Response } from "express";
import { EventService } from "../services/event.service";

const service = new EventService();

export class EventController {
  async create(req: Request, res: Response) {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }

    const event = await service.createEvent(name);

    return res.json(event);
  }
}
