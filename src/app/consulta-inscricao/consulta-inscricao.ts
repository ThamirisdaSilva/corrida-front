import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { finalize, timeout, type Subscription } from 'rxjs';
import { InscricaoApi, type Inscricao } from './incricao.api';

@Component({
  selector: 'app-consulta-inscricao',
  standalone: true,
  templateUrl: './consulta-inscricao.html',
  styleUrl: './consulta-inscricao.css',
})
export class ConsultaInscricao {
  private readonly api = inject(InscricaoApi);
  private consultaAtual?: Subscription;
  readonly resultado = signal<Inscricao | null>(null);
  readonly carregando = signal(false);
  readonly mensagem = signal('');

  limpar() {
    this.consultaAtual?.unsubscribe();
    this.consultaAtual = undefined;
    this.resultado.set(null);
    this.mensagem.set('');
    this.carregando.set(false);
  }

  consultar(valor: string) {
    if (this.carregando()) return;
    this.limpar();
    const protocolo = valor.trim().toUpperCase();

    if (!/^CORRIDA-\d{3}$/.test(protocolo)) {
      this.mensagem.set('Digite um protocolo no formato CORRIDA-001.');
      return;
    }

    this.carregando.set(true);
    this.consultaAtual = this.api.buscar(protocolo).pipe(
      timeout(5000),
      finalize(() => this.carregando.set(false)),
    ).subscribe({
      next: inscricao => this.resultado.set(inscricao),
      error: (erro: unknown) => {
        const status = erro instanceof HttpErrorResponse ? erro.status : null;
        switch (status) {
          case 401:
            this.mensagem.set('Sua sessão não está ativa. Entre para consultar.');
            break;
          case 403:
            this.mensagem.set('Sua conta não tem permissão para consultar esta inscrição.');
            break;
          case 404:
            this.mensagem.set('Inscrição não encontrada.');
            break;
          case 400:
            this.mensagem.set('Confira o formato do protocolo.');
            break;
          default:
            this.mensagem.set('Não foi possível consultar. Tente novamente.');
        }
      },
    });
  }
}
