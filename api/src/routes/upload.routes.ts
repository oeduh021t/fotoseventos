import { Router } from "express";
import multer from "multer";
import { PhotoService } from "../services/photo.service";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });
const service = new PhotoService();

// upload de foto
router.post("/e/:code/photos", upload.single("photo"), async (req, res) => {
  try {
    const { code } = req.params;

    if (!req.file) {
      return res.status(400).json({ error: "No file" });
    }

    const photo = await service.savePhoto(req.file, code);

    res.json(photo);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
