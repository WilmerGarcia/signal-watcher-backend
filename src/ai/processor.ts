import openai from './openai'

const analyzeEvent = async (text: string) => {
const prompt = `
  Recibe el siguiente evento de ciberseguridad y realiza un análisis detallado. 

  1. Resume el evento en lenguaje natural.
  2. Clasifica la severidad del evento utilizando una de las siguientes opciones: 
    - "BAJA"
    - "MEDIA"
    - "ALTA"
    - "CRÍTICA"
  3. Proporciona una sugerencia clara sobre la siguiente acción que debería tomar el analista.
  4. Genera los labels que no se repitan y esto seria el nombre principal del ataque, maximo 1
  5. Genera etiquetas relevantes relacionadas con el evento (palabras clave) trata de no repetir palabras clave que ya usaste en otros analisis.
    
  Formato esperado en JSON:

  {
    "summary": "...", // Resumen breve del evento
    "severity": "BAJA | MEDIA | ALTA | CRÍTICA", // Clasificación de severidad
    "suggestion": "...", // Sugerencia de acción
    "labels": ["..."], // nombres del label
    "keywords": ["..."] // Palabras clave
  }

  Texto del evento:
  """
  ${text}
  """
`.trim()

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2
  })

  const raw = completion.choices?.[0]?.message?.content || "{}"

  try {
    const result = JSON.parse(raw)
    return {
      summary: result.summary || null,
      severity: result.severity || null,
      suggestion: result.suggestion || null,
      labels: result.labels || [],
      keywords: result.keywords || []
    }
  } catch (error) {
    console.error("❌ Error al parsear respuesta IA:", raw)
    throw new Error("Error al interpretar respuesta de la IA")
  }
}


const SimulationIA = async () => {
  const prompt = 'Genera un evento de ciberseguridad en una línea de texto (15-20 palabras), diferente a los ejemplos previos, no repitas los mismos eventos ni parecidos. Solo proporciona el texto del evento, sin ninguna introducción adicional. Evita usar nombres de personas o nacioanalidades o cosas que no se deben mencionar';
    const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2
  })
  const raw = completion.choices?.[0]?.message?.content || ""
  try {
    return raw;
  } catch (error) {
    console.error("❌ Error en la respuesta IA:", raw)
    throw new Error("Error al interpretar respuesta de la IA")
  }
}

export { analyzeEvent, SimulationIA }