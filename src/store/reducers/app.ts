import { createSlice } from '@reduxjs/toolkit';
import * as process from 'process';
import { IUser } from 'shared/dtos/user';
import { IUserSettings } from 'shared/interface/user-settings';

interface ISettings {
  haptics: boolean;
  userSettings: IUserSettings;
}

export interface IAppState {
  version: string;
  environment: string;
  loading: boolean;
  offline: boolean;
  deviceId: string;
  platform: string;
  user: IUser | null;
  native: boolean;
  settings: ISettings;
}

export const initialState: IAppState = {
  version: process.env.REACT_APP_VERSION || '0.0.1(1)',
  environment: process.env.REACT_APP_ENVIRONMENT || 'stage',
  deviceId: '',
  platform: '',
  user: null,
  loading: true,
  offline: false,
  native: false,
  settings: {
    haptics: true,
    userSettings: {
      id: null,
      user_id: null,
      enable_push: false,
      time_zone: null,
    },
  },
};

const app = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLoading: (state, data: { payload: boolean }) => {
      return {
        ...state,
        loading: data.payload,
      };
    },
    setInitialData: (state, data: { payload: { deviceId: string; platform: string; native: boolean; settings?: object } }) => {
      return {
        ...state,
        deviceId: data.payload.deviceId,
        platform: data.payload.platform,
        native: data.payload.native,
      };
    },
    setOffline: (state, data: { payload: boolean }) => {
      return {
        ...state,
        offline: data.payload,
      };
    },
    setUserData: (state, data: { payload: { user: IUser } }) => {
      return {
        ...state,
        user: data.payload.user,
      };
    },
    updateUserData: (state, data: { payload: IUser }) => {
      return {
        ...state,
        user: {
          ...state.user,
          ...data.payload,
        },
      };
    },
    updateSettings: (state, data: { payload: ISettings }) => {
      return {
        ...state,
        settings: {
          ...state.settings,
          ...data.payload,
        },
      };
    },
    updateUserSettings: (state, data: { payload: IUserSettings }) => {
      return {
        ...state,
        settings: {
          ...state.settings,
          userSettings: {
            ...state.settings.userSettings,
            ...data.payload,
          },
        },
      };
    },
  },
});

export const actions = app.actions;
export default app.reducer;
