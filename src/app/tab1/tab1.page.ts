import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  concluida: boolean;
  quantidade: number;
  valor: number;
  exibirDescricao?: boolean;
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  myTasks: Tarefa[] = [];
  private apiUrl = 'http://localhost:3000';
  private usuarioId: number = 0;

  constructor(private alertController: AlertController, private http: HttpClient) {
    const usuarioLogado = localStorage.getItem('usuarioLogado');
    if (usuarioLogado) {
      this.usuarioId = JSON.parse(usuarioLogado).id;
    }
  }

  // Carrega tarefas da API toda vez que a aba é aberta
  ionViewWillEnter() {
    this.carregarTarefas();
  }

  carregarTarefas() {
    this.http.get<Tarefa[]>(`${this.apiUrl}/tarefas/${this.usuarioId}`).subscribe({
      next: (tarefas) => {
        this.myTasks = tarefas.map(t => ({ ...t, exibirDescricao: false }));
      },
      error: (err) => console.error('Erro ao carregar tarefas', err)
    });
  }

  async abrirAlertaNovaTarefa() {
    const alert = await this.alertController.create({
      header: 'Nova Tarefa',
      inputs: [
        { name: 'titulo', type: 'text', placeholder: 'Título' },
        { name: 'descricao', type: 'textarea', placeholder: 'Descrição' },
        { name: 'quantidade', type: 'number', placeholder: 'Quantidade (ex: 2)', min: 1 },
        { name: 'valor', type: 'number', placeholder: 'Valor unitário (ex: 9.90)', min: 0 },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Adicionar',
          handler: (data) => {
            if (data.titulo && data.titulo.trim() !== '') {
              this.http.post<Tarefa>(`${this.apiUrl}/tarefas`, {
                titulo: data.titulo,
                descricao: data.descricao || '',
                usuario_id: this.usuarioId,
                quantidade: parseInt(data.quantidade) || 1,
                valor: parseFloat(data.valor) || 0.00,
              }).subscribe({
                next: () => this.carregarTarefas(),
                error: (err) => console.error('Erro ao criar tarefa', err)
              });
            }
          }
        }
      ]
    });
    await alert.present();
  }

  apagarTarefa(tarefa: Tarefa) {
    this.http.delete(`${this.apiUrl}/tarefas/${tarefa.id}`).subscribe({
      next: () => this.carregarTarefas(),
      error: (err) => console.error('Erro ao apagar tarefa', err)
    });
  }

  marcarConcluida(tarefa: Tarefa) {
    tarefa.concluida = !tarefa.concluida;
    this.http.put<Tarefa>(`${this.apiUrl}/tarefas/${tarefa.id}`, {
      titulo: tarefa.titulo,
      descricao: tarefa.descricao,
      concluida: tarefa.concluida,
      quantidade: tarefa.quantidade,
      valor: tarefa.valor,
    }).subscribe({
      error: (err) => console.error('Erro ao atualizar tarefa', err)
    });
  }

  async abrirAlertaEditarTarefa(tarefa: Tarefa) {
    const alert = await this.alertController.create({
      header: 'Editar Tarefa',
      inputs: [
        { name: 'titulo', type: 'text', value: tarefa.titulo, placeholder: 'Título' },
        { name: 'descricao', type: 'textarea', value: tarefa.descricao, placeholder: 'Descrição' },
        { name: 'quantidade', type: 'number', value: String(tarefa.quantidade ?? 1), placeholder: 'Quantidade', min: 1 },
        { name: 'valor', type: 'number', value: String(tarefa.valor ?? 0), placeholder: 'Valor unitário', min: 0 },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Salvar',
          handler: (data) => {
            if (data.titulo && data.titulo.trim() !== '') {
              this.http.put<Tarefa>(`${this.apiUrl}/tarefas/${tarefa.id}`, {
                titulo: data.titulo,
                descricao: data.descricao || '',
                concluida: tarefa.concluida,
                quantidade: parseInt(data.quantidade) || 1,
                valor: parseFloat(data.valor) || 0.00,
              }).subscribe({
                next: () => this.carregarTarefas(),
                error: (err) => console.error('Erro ao editar tarefa', err)
              });
            }
          }
        }
      ]
    });
    await alert.present();
  }
}
