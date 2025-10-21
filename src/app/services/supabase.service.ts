import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../enums/supabase.enum';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      SUPABASE.URL,
      SUPABASE.KEY
    );
  }

  async getUsers() {
    const { data, error } = await this.supabase.from('users').select('*');
    if (error) { console.error(error); return []; }
    return data;
  }

  async removeUser(userId: string) {
    const { error } = await this.supabase.from('users').delete().eq('id', userId);
    if (error) console.error(error);
  }

  async getActiveSessions() {
    const { data, error } = await this.supabase.from('sessions').select('*');
    if (error) { console.error(error); return []; }
    return data;
  }

  async updateSessionStatus(userId: string, allowed: boolean) {
    const { error } = await this.supabase
      .from('sessions')
      .update({ allowed })
      .eq('user_id', userId);
    if (error) console.error(error);
  }
}
