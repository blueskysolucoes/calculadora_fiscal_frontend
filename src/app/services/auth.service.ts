import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../enums/supabase.enum';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      SUPABASE.URL,
      SUPABASE.KEY
    );
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signInWithPassword({ email, password });
    if (error) { console.error(error); return null; }
    localStorage.setItem("token", data?.session.access_token);
    return data;
  }

  async signInWithGoogle() {
    const { data, error } = await this.supabase.auth.signInWithOAuth({ provider: 'google' });
    if (error) console.error(error);
    return data;
  }

  async signOut() {
    localStorage.removeItem("token");
    await this.supabase.auth.signOut();
  }
}
