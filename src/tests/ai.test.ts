import { analyzeEvent } from '../ai/processor';

describe('IA Processor', () => {
  it('debería responder con resumen, severidad y sugerencia', async () => {
    const res = await analyzeEvent('Se detectó un dominio sospechoso');
    expect(res).toHaveProperty('summary');
    expect(res).toHaveProperty('severity');
    expect(res).toHaveProperty('suggestion');
  });
});   
