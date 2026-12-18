import { Component, inject, output, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize, timeout, type Observable } from 'rxjs';

@Component({
  selector: 'app-sessao-demo',
  standalone: true,
  templateUrl: './sessao-demo.html',
})
export class SessaoDemo {
  private readonly http = inject(HttpClient);
  readonly sessaoAlterada = output<void>();
  readonly ocupado = signal(false);
  readonly mensagem = signal('');

  entrar(codigo: string) {
    this.alterarSessao(
      this.http.post<void>('/api/demo/sessao', { codigo: codigo.trim() }),
      'Sessão criada. Faça a consulta.',
    );
  }

  sair() {
    this.alterarSessao(
      this.http.delete<void>('/api/demo/sessao'),
      'Sessão encerrada.',
    );
  }

  private alterarSessao(pedido: Observable<void>, sucesso: string) {
    if (this.ocupado()) return;
    this.ocupado.set(true);
    this.mensagem.set('');
    pedido.pipe(timeout(5000), finalize(() => this.ocupado.set(false))).subscribe({
      next: () => {
        this.sessaoAlterada.emit();
        this.mensagem.set(sucesso);
      },
      error: () => this.mensagem.set('Não foi possível atualizar a sessão.'),
    });
  }
}
