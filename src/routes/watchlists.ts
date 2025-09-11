import { Router } from 'express'
import prisma from '../prisma/prisma';
import {authMiddleware} from '../auth/middleware'
const router = Router()

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, keywords } = req.body
    if (!name || !Array.isArray(keywords)) {
      return res.status(400).json({ error: 'name y keywords[] requeridos' })
    }

    const watchList = await prisma.watchList.create({
      data: { name, keywords }
    })

    res.status(201).json(watchList)
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && (error as any).code === 'P2002') {
      res.status(400).json({ error: 'Ya existe una WatchList con ese nombre' })
    } else {
      console.error(error)
      res.status(500).json({ error: 'Error interno' })
    }
  }
})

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

    res.json({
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
    res.status(500).json({ error: 'Error al consultar listas de observación' })
  }
})

// Actualizar una Watchlist existente
router.put('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { name, keywords } = req.body;

  // Verificar que el nombre y los keywords sean válidos
  if (!name || !Array.isArray(keywords)) {
    return res.status(400).json({ error: 'name y keywords[] son requeridos' });
  }

  try {
    // Buscar la Watchlist
    const watchList = await prisma.watchList.findUnique({
      where: { id }
    });

    // Si la Watchlist no existe, devolver un error
    if (!watchList) {
      return res.status(404).json({ error: 'Watchlist no encontrada' });
    }

    // Actualizar la Watchlist
    const updatedWatchList = await prisma.watchList.update({
      where: { id },
      data: { name, keywords }
    });

    res.json(updatedWatchList);
  } catch (error) {
    console.error("❌ Error PUT /watchlists/:id:", error);
    res.status(500).json({ error: 'Error interno al actualizar la Watchlist' });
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
      return res.status(404).json({ error: 'Watchlist no encontrada' });
    }

    // Eliminar la Watchlist
    await prisma.watchList.delete({
      where: { id }
    });

    res.status(200).send(watchList);
  } catch (error) {
    console.error("❌ Error DELETE /watchlists/:id:", error);
    res.status(500).json({ error: 'Error interno al eliminar la Watchlist' });
  }
});


export default router