import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { finalize, timeout } from 'rxjs';
import { InscricaoApi, type Inscricao } from './incricao.api';

@Component({
  selector: 'app-consulta-inscricao',
  standalone: true,
  templateUrl: './consulta-inscricao.html',
  styleUrl: './consulta-inscricao.css',
})
export class ConsultaInscricao {
  private readonly api = inject(InscricaoApi);
  readonly resultado = signal<Inscricao | null>(null);
  readonly carregando = signal(false);
  readonly mensagem = signal('');

  consultar(valor: string) {
    if (this.carregando()) return;
    this.resultado.set(null);
    this.mensagem.set('');
    const protocolo = valor.trim().toUpperCase();
    if (!/^CORRIDA-\d{3}$/.test(protocolo)) {
      this.mensagem.set('Digite um protocolo no formato CORRIDA-001.');
      return;
    }

    this.carregando.set(true);
    this.api.buscar(protocolo).pipe(
      timeout(5000),
      finalize(() => this.carregando.set(false))
    ).subscribe({
      next: (inscricao) => this.resultado.set(inscricao),
      error: (erro: unknown) => {
        if (erro instanceof HttpErrorResponse && erro.status === 404) {
          this.mensagem.set('Inscrição não encontrada.');
        } else if (erro instanceof HttpErrorResponse && erro.status === 400) {
          this.mensagem.set('Confira o formato do protocolo.');
        } else {
          this.mensagem.set('Não foi possível consultar. Tente novamente.');
        }
      },
    });
  }
}
