import { Component, signal } from '@angular/core';
import { ConsultaInscricao } from './consulta-inscricao/consulta-inscricao';
import { SessaoDemo } from './sessao-demo/sessao.demo';

@Component({
  selector: 'app-root',
  imports: [ConsultaInscricao, SessaoDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('corrida-front');
}
