import { prisma } from "../database/prisma";
import { randomBytes } from "crypto";

function generateCode() {
  return randomBytes(4).toString("hex").toUpperCase();
}

export class EventService {
  async createEvent(name: string) {
    const code = generateCode();

    const event = await prisma.event.create({
      data: {
        name,
        code,
      },
    });

    return {
      id: event.id,
      name: event.name,
      code: event.code,
      url: `/e/${event.code}`,
    };
  }
}
