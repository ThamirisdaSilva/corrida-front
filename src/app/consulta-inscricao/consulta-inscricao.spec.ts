import { describe, it, expect } from 'vitest';
import { ConsultaInscricao } from './consulta-inscricao';

describe('ConsultaInscricao', () => {
  it('localiza uma inscrição confirmada', () => {
    const componente = new ConsultaInscricao();

    componente.protocolo = 'CORRIDA-001';
    componente.consultar();

    expect(componente.resultado()?.situacao).toBe('Confirmada');
  });

  it('normaliza espaços e letras minúsculas', () => {
    const componente = new ConsultaInscricao();

    componente.protocolo = '  corrida-001  ';
    componente.consultar();

    expect(componente.resultado()?.protocolo).toBe('CORRIDA-001');
  });

  it('informa que o protocolo não existe', () => {
    const componente = new ConsultaInscricao();

    componente.protocolo = 'CORRIDA-999';
    componente.consultar();

    expect(componente.resultado()).toBeNull();
    expect(componente.mensagem()).toBe(
      'Não encontramos uma inscrição com esse protocolo.'
    );
  });
});
