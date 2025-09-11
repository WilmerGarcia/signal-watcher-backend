import openai from './openai'

const analyzeEvent = async (text: string) => {
  const prompt = `
Analiza el siguiente evento de ciberseguridad y responde en formato JSON:

Texto del evento:
"""
${text}
"""

Formato esperado:
{
  "summary": "...",
  "severity": "BAJA | MEDIA | ALTA | CRÍTICA",
  "suggestion": "...",
  "labels": ["..."],
  "keywords": ["..."]
}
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
  const prompt = 'Dame un texto sobre un caso de ciberseguridad no importa el tipo de caso quiero la alerta, un renglon de texto y que sea diferente a los ejemplos anteriores, solo el texto no pongas alerta de seguridad: o cosas asi, solo el texto';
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