import fs from "fs";
import path from "path";
import { prisma } from "../database/prisma";

export class PhotoService {
  private uploadDir: string;

  constructor() {
    // Define a pasta de uploads dentro do container (/app/uploads)
    this.uploadDir = path.join(process.cwd(), "uploads");

    // Cria a pasta fisicamente caso ela não exista
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async savePhoto(file: Express.Multer.File, code: string) {
    const event = await prisma.event.findUnique({
      where: { code }
    });

    if (!event) {
      throw new Error("Event not found");
    }

    // Gera um nome único para o arquivo para evitar substituições
    const fileExtension = path.extname(file.originalname) || ".jpg";
    const uniqueFileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${fileExtension}`;
    const finalPath = path.join(this.uploadDir, uniqueFileName);

    try {
      console.log(`💾 Salvando foto localmente no servidor: ${uniqueFileName}`);

      // Escreve o buffer do arquivo direto no disco do Ubuntu
      fs.writeFileSync(finalPath, file.buffer);

      // Define a URL estática que o frontend vai acessar.
      // O Express vai servir essa pasta na rota /uploads
      const fileUrl = `/uploads/${uniqueFileName}`;

      console.log("✅ Foto salva localmente com sucesso!");

      // Grava no banco de dados Postgres
      const photo = await prisma.photo.create({
        data: {
          url: fileUrl,
          eventId: event.id
        }
      });

      return photo;

    } catch (error: any) {
      console.error("❌ FALHA AO SALVAR FOTO NO DISCO LOCAL:", error);
      throw error;
    }
  }
}
