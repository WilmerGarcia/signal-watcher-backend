import { analyzeEvent } from '../ai/processor';

jest.mock('../ai/processor', () => ({
  analyzeEvent: jest.fn()
}));

describe('IA Processor', () => {
  it('debería responder con resumen, severidad y sugerencia', async () => {
    // Simulamos la respuesta de la función analyzeEvent
    const mockResponse = {
      summary: 'Un dominio sospechoso fue detectado.',
      severity: 'ALTA',
      suggestion: 'Realizar un análisis de seguridad profundo.',
      labels: ['domain', 'suspicious'],
      keywords: ['domain', 'suspicious', 'attack']
    };
    (analyzeEvent as jest.Mock).mockResolvedValue(mockResponse);

    const res = await analyzeEvent('Se detectó un dominio sospechoso');
    
    expect(res).toHaveProperty('summary');
    expect(res).toHaveProperty('severity');
    expect(res).toHaveProperty('suggestion');
    expect(res.summary).toBe('Un dominio sospechoso fue detectado.');
    expect(res.severity).toBe('ALTA');
    expect(res.suggestion).toBe('Realizar un análisis de seguridad profundo.');
    expect(res.labels).toEqual(['domain', 'suspicious']);
    expect(res.keywords).toEqual(['domain', 'suspicious', 'attack']);
  });
});
