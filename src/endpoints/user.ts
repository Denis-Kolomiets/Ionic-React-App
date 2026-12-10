import http from '@src/services/http';

import { REST_API } from '@src/shared/constants/app';
import { ICreateUser, IUpdateUser, ISignInUser, ISignUpUser } from '@src/shared/interface/request';
import { IUser } from '@src/shared/dtos/user';
import { IResponse } from '@src/shared/interface/response';

export const getUser = async (): Promise<IResponse<IUser>> => {
  return http.get(`${REST_API}/v1/user/me`);
};

export const updateUser = async (data: IUpdateUser): Promise<IResponse<IUser>> => {
  return http.patch(`${REST_API}/v1/user/update_account`, data);
};

export const createUser = async (data: ICreateUser): Promise<IResponse<IUser>> => {
  return http.post(`${REST_API}/v1/users`, data);
};

export const userSignIn = async (data: ISignInUser): Promise<IResponse<IUser | any>> => {
  return http.post(`${REST_API}/v1/users/sign_in`, data);
};

export const userSignUp = async (data: ISignUpUser): Promise<IResponse<IUser>> => {
  return http.post(`${REST_API}/v1/users/sign_up`, data);
};

export const userSignOut = async (): Promise<IResponse<null>> => {
  return http.delete(`${REST_API}/v1/users/sign_out`);
};

export const resetPassword = async (email: string): Promise<IResponse<null>> => {
  return http.post(`${REST_API}/v1/users/reset_password?email=${email}`);
};

export const refreshToken = async (token?: string): Promise<IResponse<{ [key: string]: string } | null>> => {
  return http.post(
    `${REST_API}/v1/users/tokens`,
    {},
    {
      headers: {
        ['Refresh-Token']: token,
      },
    }
  );
};
