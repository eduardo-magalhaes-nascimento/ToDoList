import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NavController } from '@ionic/angular';

export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  concluida: boolean;
  quantidade: number;
  valor: number;
}

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  myTasks: Tarefa[] = [];
  totalTarefas = 0;
  tarefasConcluidas = 0;
  tarefasPendentes = 0;
  progresso = 0;
  totalQuantidade = 0;
  valorTotal = 0;

  mensagemMotivacional = '';
  nomeUsuario = '';
  private apiUrl = 'http://localhost:3000';
  private usuarioId: number = 0;

  constructor(private http: HttpClient, private navCtrl: NavController) {}

  deslogar() {
    localStorage.removeItem('usuarioLogado');
    this.navCtrl.navigateRoot('/login');
  }

  // O ciclo 'ionViewWillEnter' dispara toda vez que o usuário entra nesta tab
  ionViewWillEnter() {
    const usuarioLogado = localStorage.getItem('usuarioLogado');
    if (usuarioLogado) {
      const user = JSON.parse(usuarioLogado);
      this.usuarioId = user.id;
      this.nomeUsuario = user.usuario;
    }
    this.carregarEstatisticas();
  }

  carregarEstatisticas() {
    if (!this.usuarioId) {
      return;
    }

    this.http.get<Tarefa[]>(`${this.apiUrl}/tarefas/${this.usuarioId}`).subscribe({
      next: (tarefas) => {
        this.myTasks = tarefas;
        this.totalTarefas = this.myTasks.length;
        this.tarefasConcluidas = this.myTasks.filter(t => t.concluida).length;
        this.tarefasPendentes = this.totalTarefas - this.tarefasConcluidas;

        // Calcula a porcentagem entre 0.0 e 1.0
        this.progresso = this.totalTarefas > 0 ? (this.tarefasConcluidas / this.totalTarefas) : 0;

        // Soma quantidade e valor total
        this.totalQuantidade = this.myTasks.reduce((acc, t) => acc + (t.quantidade || 1), 0);
        this.valorTotal = this.myTasks.reduce((acc, t) => acc + ((t.quantidade || 1) * (t.valor || 0)), 0);

        this.definirMensagem();
      },
      error: (err) => {
        console.error('Erro ao carregar estatísticas do backend', err);
      }
    });
  }

  definirMensagem() {
    if (this.totalTarefas === 0) {
      this.mensagemMotivacional = 'Nenhuma tarefa criada ainda. Vá para a Lista do Dia para começar! 📋';
    } else if (this.progresso === 1) {
      this.mensagemMotivacional = 'Incrível! Todas as suas tarefas foram concluídas! 🎉';
    } else if (this.progresso >= 0.5) {
      this.mensagemMotivacional = 'Muito bem! Você concluiu metade ou mais das suas metas. Continue firme! 💪';
    } else if (this.progresso > 0) {
      this.mensagemMotivacional = 'Você começou! Cada pequena tarefa concluída é um passo à frente. 🚀';
    } else {
      this.mensagemMotivacional = 'Você tem tarefas pendentes. Que tal começar a primeira agora? 🎯';
    }
  }
}
