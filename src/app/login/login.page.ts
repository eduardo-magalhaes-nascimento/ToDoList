import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: 'login.page.html',
  styleUrls: ['login.page.scss'],
  standalone: false,
})
export class LoginPage {
  usuario = '';
  senha = '';
  erroLogin = '';

  private apiUrl = 'http://localhost:3000';

  constructor(private navCtrl: NavController, private http: HttpClient) {}

  fazerLogin() {
    this.erroLogin = 'Conectando ao servidor...';
    
    if (!this.usuario || !this.senha) {
      this.erroLogin = 'Preencha usuário e senha (admin / admin123).';
      return;
    }

    this.http.post<any>(`${this.apiUrl}/login`, {
      usuario: this.usuario,
      senha: this.senha
    }).subscribe({
      next: (res) => {
        if (res.success) {
          this.erroLogin = 'Login com sucesso! Redirecionando...';
          localStorage.setItem('usuarioLogado', JSON.stringify(res.user));
          // Força a navegação pela raiz para resetar as rotas
          this.navCtrl.navigateRoot('/tabs/tab1');
        } else {
          this.erroLogin = 'Credenciais incorretas recebidas.';
        }
      },
      error: (err) => {
        this.erroLogin = 'Erro na API: O servidor Node (porta 3000) está rodando?';
        console.error('Erro no login:', err);
      }
    });
  }
}
