import { Router } from 'express'
import {SimulationIA, analyzeEvent} from '../ai/processor'
import prisma from '../prisma/prisma'
import {authMiddleware} from '../auth/middleware'
import type { AnalyzedEventResult, Severity } from '../types/event'

const router = Router()

const allowedSeverities: Severity[] = ["BAJA", "MEDIA", "ALTA", "CRÍTICA"];


router.post('/', authMiddleware,async (req, res) => {
  try {
    const { text } = req.body
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'text es requerido' })
    }

    // 1. Ejecutar análisis IA
    const aiResult: AnalyzedEventResult = await analyzeEvent(text)

    // 2. Validar severidad
    const severity: Severity | null = allowedSeverities.includes(aiResult.severity as Severity)
      ? aiResult.severity as Severity
      : null

    const {
      summary = null,
      suggestion = null,
      labels = [],
      keywords = []
    } = aiResult

    // 3. Buscar listas existentes por keyword
    const candidateLists = await prisma.watchList.findMany({
      where: { keywords: { hasSome: keywords } }
    })

    // 4. Si no encuentra, crea por etiquetas
    const fallbackLabels = labels.length ? labels : ['general']
    const finalWatchLists = candidateLists.length
      ? candidateLists
      : await Promise.all(
          fallbackLabels.map(label =>
            prisma.watchList.upsert({
              where: { name: label.toLowerCase() },
              update: {},
              create: { name: label.toLowerCase(), keywords: [] }
            })
          )
        )

    // 5. Crear evento con relación a listas
    const event = await prisma.event.create({
      data: {
        rawContent: text,
        summary,
        severity,
        suggestion,
        labels,
        keywords,
        state: 'NUEVO',
        watchLists: {
          connect: finalWatchLists.map((wl: { id: string }) => ({ id: wl.id }))
        }
      },
      include: { watchLists: true }
    })

    res.json(event)
  } catch (error) {
    console.error("❌ Error IA/analyze:", error)
    res.status(500).json({ error: 'IA error' })
  }
})


router.post('/simulation', authMiddleware,async (req, res) => {
  try {
    const aiResult = await SimulationIA();
    res.json(aiResult)
  } catch (error) {
    console.error("❌ Error IA/analyze:", error)
    res.status(500).json({ error: 'IA error' })
  }
})

export default router