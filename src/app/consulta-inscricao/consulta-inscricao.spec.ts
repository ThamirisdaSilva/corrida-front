import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ConsultaInscricao } from './consulta-inscricao';
import { InscricaoApi } from './incricao.api';

describe('ConsultaInscricao com API', () => {
  const api = { buscar: vi.fn() };
  let tela: ConsultaInscricao;

  beforeEach(() => {
    api.buscar.mockReset();
    TestBed.configureTestingModule({
      providers: [{ provide: InscricaoApi, useValue: api }],
    });
    tela = TestBed.runInInjectionContext(() => new ConsultaInscricao());
  });

  it('exibe a inscrição recebida da API', () => {
    api.buscar.mockReturnValue(of({
      protocolo: 'CORRIDA-001', modalidade: '10 km', situacao: 'Confirmada',
    }));
    tela.consultar('CORRIDA-001');
    expect(tela.resultado()?.situacao).toBe('Confirmada');
    expect(tela.carregando()).toBe(false);
  });

  it('normaliza o protocolo antes de enviar', () => {
    api.buscar.mockReturnValue(of({
      protocolo: 'CORRIDA-001', modalidade: '10 km', situacao: 'Confirmada',
    }));
    tela.consultar('  corrida-001  ');
    expect(api.buscar).toHaveBeenCalledWith('CORRIDA-001');
  });

  it('trata protocolo não encontrado', () => {
    api.buscar.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 404 })));
    tela.consultar('CORRIDA-999');
    expect(tela.resultado()).toBeNull();
    expect(tela.mensagem()).toBe('Inscrição não encontrada.');
    expect(tela.carregando()).toBe(false);
  });
});
