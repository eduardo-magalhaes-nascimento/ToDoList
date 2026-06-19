import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

export interface Usuario {
  id: number;
  usuario: string;
  role: string;
}

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  usuarios: Usuario[] = [];
  private apiUrl = 'http://localhost:3000';

  constructor(private alertController: AlertController, private http: HttpClient) {}

  ionViewWillEnter() {
    this.carregarUsuarios();
  }

  carregarUsuarios() {
    this.http.get<Usuario[]>(`${this.apiUrl}/admin/usuarios`).subscribe({
      next: (lista) => this.usuarios = lista,
      error: (err) => console.error('Erro ao carregar usuários', err)
    });
  }

  async abrirAlertaNovoUsuario() {
    // Passo 1: Coletar usuário e senha (inputs de texto)
    const alertDados = await this.alertController.create({
      header: 'Novo Usuário',
      subHeader: 'Passo 1 de 2 — Dados de acesso',
      inputs: [
        { name: 'usuario', type: 'text', placeholder: 'Nome de usuário' },
        { name: 'senha', type: 'password', placeholder: 'Senha' },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Próximo →',
          handler: (data) => {
            if (data.usuario && data.senha) {
              // Passo 2: Escolher o tipo de cargo
              this.abrirAlertaEscolherRole(data.usuario, data.senha);
            }
          }
        }
      ]
    });
    await alertDados.present();
  }

  async abrirAlertaEscolherRole(usuario: string, senha: string) {
    // Passo 2: Escolher o cargo (radio buttons isolados funcionam corretamente)
    const alertRole = await this.alertController.create({
      header: 'Tipo de Usuário',
      subHeader: 'Passo 2 de 2 — Escolha o cargo',
      inputs: [
        {
          name: 'role',
          type: 'radio',
          label: '👤  Cliente (acesso padrão)',
          value: 'CLIENTE',
          checked: true
        },
        {
          name: 'role',
          type: 'radio',
          label: '🛡️  Administrador (acesso total)',
          value: 'ADMIN'
        }
      ],
      buttons: [
        { text: '← Voltar', role: 'cancel' },
        {
          text: 'Criar Usuário ✓',
          handler: (role) => {
            this.http.post(`${this.apiUrl}/admin/usuarios`, {
              usuario,
              senha,
              role: role || 'CLIENTE'
            }).subscribe({
              next: () => this.carregarUsuarios(),
              error: (err) => console.error('Erro ao criar usuário', err)
            });
          }
        }
      ]
    });
    await alertRole.present();
  }

  async excluirUsuario(user: Usuario) {
    const alert = await this.alertController.create({
      header: 'Confirmar Exclusão',
      message: `Deseja excluir o usuário "${user.usuario}"? Todas as tarefas dele serão removidas.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: () => {
            this.http.delete(`${this.apiUrl}/admin/usuarios/${user.id}`).subscribe({
              next: () => this.carregarUsuarios(),
              error: (err) => console.error('Erro ao excluir usuário', err)
            });
          }
        }
      ]
    });
    await alert.present();
  }
}
