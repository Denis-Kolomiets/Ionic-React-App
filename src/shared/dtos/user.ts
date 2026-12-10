export interface IUser {
  id?: number | undefined;
  user_name?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  created_at?: string;
  updated_at?: string;
  registered?: boolean;
  password?: string;
  password_confirmation?: string;
  avatar_url?: string;
}
