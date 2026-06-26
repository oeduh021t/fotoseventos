import { Router } from "express";
import { prisma } from "../database/prisma";

const router = Router();

// buscar evento pelo código
router.get("/api/events/:code", async (req, res) => {
  const { code } = req.params;

  const event = await prisma.event.findUnique({
    where: { code },
    include: { photos: true }
  });

  if (!event) {
    return res.status(404).send("Evento não encontrado");
  }

  res.json(event);
});

export default router;
