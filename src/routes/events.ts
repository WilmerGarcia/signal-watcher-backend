import { Router } from 'express'
import prisma from '../prisma/prisma'
import { authMiddleware } from '../auth/middleware'
import { responseStatus } from '../types/statusCode'

const router = Router()

// Ruta GET para obtener eventos con paginación y filtros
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
    res.status(responseStatus.OK.code).json({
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
    res.status(responseStatus.INTERNAL_SERVER_ERROR.code).json({
      error: responseStatus.INTERNAL_SERVER_ERROR.message,
    });
  }
});

// Ruta PUT para actualizar el estado de un evento
router.put('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { state } = req.body;

  // Validación de datos
  if (!state) {
    return res.status(responseStatus.BAD_REQUEST.code).json({
      error: responseStatus.BAD_REQUEST.message,
    });
  }

  try {
    const event = await prisma.event.findUnique({
      where: { id },
    });
    if (!event) {
      return res.status(responseStatus.NOT_FOUND.code).json({
        error: responseStatus.NOT_FOUND.message,
      });
    }
    const updatedEvent = await prisma.event.update({
      where: { id },
      data: {
        state: state || event.state,
      },
    });
    res.status(responseStatus.OK.code).json(updatedEvent);
  } catch (error) {
    console.error("❌ Error PUT /events/:id:", error);
    res.status(responseStatus.INTERNAL_SERVER_ERROR.code).json({
      error: responseStatus.INTERNAL_SERVER_ERROR.message,
    });
  }
});

export default router;
