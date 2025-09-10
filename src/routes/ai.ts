import { Router } from 'express';
import  analyzeEvent from '../ai/processor';

const router = Router();

router.post('/analyze', async (req, res) => {
  try {
    const { text } = req.body;
    const result = await analyzeEvent(text);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'IA error' });
  }
});

export default router;