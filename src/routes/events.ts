import { Router } from 'express'
import prisma from '../prisma/prisma'
import {authMiddleware} from '../auth/middleware'

const router = Router()

router.get('/', authMiddleware, async (req, res) => {
  const { label, severity, watchListId, page = "1", limit = "10" } = req.query;

  const pageNumber = parseInt(page as string, 10);
  const pageSize = parseInt(limit as string, 10);

  const skip = (pageNumber - 1) * pageSize;
  const take = pageSize;
  const where: any = {
    state: label ? String(label) : undefined,
    severity: severity ? String(severity) : undefined,
    watchLists: watchListId
      ? {
          some: {
            id: String(watchListId),
          },
        }
      : undefined,
  };

  try {
    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: { watchLists: true },
      }),
      prisma.event.count({ where }),
    ]);
    res.json({
      data: events,
      pagination: {
        total,
        page: pageNumber,
        limit: pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    console.error("❌ Error GET /events:", error);
    res.status(500).json({ error: 'Error al consultar eventos' });
  }
});


router.put('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { state } = req.body;

  // Validación de datos
  if (!state) {
    return res.status(400).json({ error: 'El campo state es requerido.' });
  }

  try {
    const event = await prisma.event.findUnique({
      where: { id }
    });
    if (!event) {
      return res.status(404).json({ error: 'Evento no encontrado' });
    }
    const updatedEvent = await prisma.event.update({
      where: { id },
      data: {
        state: state || event.state
      }
    });
    res.json(updatedEvent);
  } catch (error) {
    console.error("❌ Error PUT /events/:id:", error);
    res.status(500).json({ error: 'Error al actualizar el evento' });
  }
})

export default router