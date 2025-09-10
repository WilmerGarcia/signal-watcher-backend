import  openai  from './openai';

const analyzeEvent = async (text: string) => {
  const prompt = `Texto del evento: ${text}
    1. Resume el evento.
    2. Clasifica la severidad (LOW, MED, HIGH, CRITICAL).
    3. Sugiere una acción para el analista.`;

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4",
    messages: [{ role: "user", content: prompt }],
  });

  const response = completion.choices?.[0]?.message?.content || "";
  const [summary, severity, suggestion] = response
    .split("\n")
    .map((line: string) => line.split(":")[1]?.trim());

  return { summary, severity, suggestion };
};
export default analyzeEvent;