import express from "express";
import cors from "cors";
import path from "path";

import eventRoutes from "./routes/event.routes";
import uploadRoutes from "./routes/upload.routes";
import publicRoutes from "./routes/public.routes";

const app = express();

app.use(cors());
app.use(express.json());

// 1º: O Express tenta casar as rotas da API (incluindo o POST do upload)
app.use("/api", eventRoutes);
app.use(uploadRoutes);
app.use("/", publicRoutes);

// 2º: Se não for nenhuma rota acima, ele tenta entregar os arquivos do frontend
app.use("/e", express.static("/event-photo/frontend"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

export default app;
