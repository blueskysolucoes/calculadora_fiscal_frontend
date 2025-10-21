import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:4000';

  constructor(private http: HttpClient) {}

  // cria sessão
  createSession(userId: string, deviceId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/session`, { userId, deviceId });
  }

  // lista sessões (admin)
  getSessions(): Observable<any> {
    return this.http.get(`${this.baseUrl}/admin/sessions`);
  }

  // altera permission de usuário
  updateUserPermission(email: string, permission: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/users/${email}/permission`, { permission });
  }

  // cria usuário
  createUser(email: string, password: string, permission: string) {
    return this.http.post(`${this.baseUrl}/users`, { email, password, permission });
  }

}
