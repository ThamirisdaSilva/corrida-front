import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface Inscricao {
  protocolo: string;
  modalidade: string;
  situacao: 'Confirmada' | 'Pendente';

}

@Injectable({ providedIn: 'root' })
export class InscricaoApi {
  private readonly http = inject(HttpClient);

  buscar(protocolo: string) {
    return this.http.get<Inscricao>(
      '/api/inscricoes/' + encodeURIComponent(protocolo)
    );
  }
}
