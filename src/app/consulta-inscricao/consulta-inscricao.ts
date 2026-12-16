import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type Inscricao = {
  protocolo: string;
  modalidade: string;
  situacao: 'Confirmada' | 'Pendente' | 'Cancelada';
};

const INSCRICOES: Record<string, Inscricao> = {
  'CORRIDA-001': {
    protocolo: 'CORRIDA-001',
    modalidade: '10 km',
    situacao: 'Confirmada',
  },
  'CORRIDA-002': {
    protocolo: 'CORRIDA-002',
    modalidade: '10 km',
    situacao: 'Pendente',
  },
  'CORRIDA-003': {
    protocolo: 'CORRIDA-003',
    modalidade: '5 km',
    situacao: 'Cancelada',
  }
};

@Component({
  selector: 'app-consulta-inscricao',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './consulta-inscricao.html',
  styleUrl: './consulta-inscricao.css',
})
export class ConsultaInscricao {
  protocolo = '';
  resultado = signal<Inscricao | null>(null);
  mensagem = signal('');

  consultar(): void {
    const codigo = this.protocolo.trim().toUpperCase();
    this.resultado.set(null);
    this.mensagem.set('');

    if (!codigo) {
      this.mensagem.set('Digite o protocolo para consultar.');
      return;
    }

    const inscricao = INSCRICOES[codigo];
    if (!Object.hasOwn(INSCRICOES, codigo) || !inscricao) {
      this.mensagem.set('Não encontramos uma inscrição com esse protocolo.');
      return;
    }

    this.resultado.set(inscricao);
  }
}
