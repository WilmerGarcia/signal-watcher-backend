import { Router } from 'express'
import prisma from '../prisma/prisma';
import { authMiddleware } from '../auth/middleware'
import { responseStatus } from '../types/statusCode'  // Importa el estándar de respuestas

const router = Router()

// Crear una nueva Watchlist
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, keywords } = req.body
    if (!name || !Array.isArray(keywords)) {
      return res.status(responseStatus.BAD_REQUEST.code).json({
        error: responseStatus.BAD_REQUEST.message
      })
    }

    const watchList = await prisma.watchList.create({
      data: { name, keywords }
    })

    res.status(responseStatus.CREATED.code).json(watchList)
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && (error as any).code === 'P2002') {
      res.status(responseStatus.BAD_REQUEST.code).json({ 
        error: 'Ya existe una WatchList con ese nombre' 
      })
    } else {
      console.error(error)
      res.status(responseStatus.INTERNAL_SERVER_ERROR.code).json({
        error: responseStatus.INTERNAL_SERVER_ERROR.message
      })
    }
  }
})

// Obtener listas de observación con paginación
router.get('/', authMiddleware, async (req, res) => {
  const { page = "1", limit = "10" } = req.query

  const pageNumber = parseInt(page as string, 10)
  const pageSize = parseInt(limit as string, 10)

  const skip = (pageNumber - 1) * pageSize
  const take = pageSize

  try {
    const [lists, total] = await Promise.all([
      prisma.watchList.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: { events: true }
      }),
      prisma.watchList.count()
    ])

    res.status(responseStatus.OK.code).json({
      data: lists,
      pagination: {
        total,
        page: pageNumber,
        limit: pageSize,
        totalPages: Math.ceil(total / pageSize)
      }
    })
  } catch (error) {
    console.error("❌ Error GET /watchlists:", error)
    res.status(responseStatus.INTERNAL_SERVER_ERROR.code).json({
      error: responseStatus.INTERNAL_SERVER_ERROR.message
    })
  }
})

// Actualizar una Watchlist existente
router.put('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { name, keywords } = req.body;

  // Verificar que el nombre y los keywords sean válidos
  if (!name || !Array.isArray(keywords)) {
    return res.status(responseStatus.BAD_REQUEST.code).json({
      error: responseStatus.BAD_REQUEST.message
    });
  }

  try {
    // Buscar la Watchlist
    const watchList = await prisma.watchList.findUnique({
      where: { id }
    });

    // Si la Watchlist no existe, devolver un error
    if (!watchList) {
      return res.status(responseStatus.NOT_FOUND.code).json({
        error: responseStatus.NOT_FOUND.message
      });
    }

    // Actualizar la Watchlist
    const updatedWatchList = await prisma.watchList.update({
      where: { id },
      data: { name, keywords }
    });

    res.status(responseStatus.OK.code).json(updatedWatchList);
  } catch (error) {
    console.error("❌ Error PUT /watchlists/:id:", error);
    res.status(responseStatus.INTERNAL_SERVER_ERROR.code).json({
      error: responseStatus.INTERNAL_SERVER_ERROR.message
    });
  }
});

// Eliminar una Watchlist existente
router.delete('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;

  try {
    // Verificar si la Watchlist existe
    const watchList = await prisma.watchList.findUnique({
      where: { id }
    });

    if (!watchList) {
      return res.status(responseStatus.NOT_FOUND.code).json({
        error: responseStatus.NOT_FOUND.message
      });
    }

    // Eliminar la Watchlist
    await prisma.watchList.delete({
      where: { id }
    });

    res.status(responseStatus.OK.code).send(watchList);
  } catch (error) {
    console.error("❌ Error DELETE /watchlists/:id:", error);
    res.status(responseStatus.INTERNAL_SERVER_ERROR.code).json({
      error: responseStatus.INTERNAL_SERVER_ERROR.message
    });
  }
});

export default router;
