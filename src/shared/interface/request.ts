import { IUser } from 'shared/dtos/user';

export interface ICreateUser extends Omit<IUser, 'id' | 'created_at' | 'updated_at'> {
  phone_uuid: string;
}

export interface ISignUpUser extends Omit<IUser, 'id' | 'created_at' | 'updated_at'> {
  password: string;
}

export interface ISignInUser extends Pick<IUser, 'email'> {
  password: string;
}

export interface IUpdateUser {
  user_name?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
}
