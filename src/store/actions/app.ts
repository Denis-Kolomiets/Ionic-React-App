import store from '..';

import { Device } from '@capacitor/device';

import { Capacitor } from '@capacitor/core';

import { createUser, getUser, resetPassword, userSignIn, userSignOut, userSignUp } from '@src/endpoints/user';

import DeviceStoreService from '@src/services/device-store';

import { ISignInUser, ISignUpUser } from '@src/shared/interface/request';
import AuthService from '@src/services/auth-service';

import { patchUserSettings } from '@src/endpoints/user-settings';
import PushNotificationsService from '@src/services/push-notifications';
import { actions } from '../reducers/app';

export const getDeviceId = () => {
  return store.getState().app.deviceId;
};

export const getPlatform = () => {
  return store.getState().app.platform;
};

const fetchInitialData = async () => {
  const isNative = Capacitor.isNativePlatform();
  const { identifier } = await Device.getId();
  const { platform } = await Device.getInfo();
  const settingsData = await DeviceStoreService.getData();

  await AuthService.setSavedTokens();

  store.dispatch(
    actions.setInitialData({
      deviceId: identifier,
      platform: platform,
      native: isNative,
      settings: settingsData,
    })
  );
  // await fetchUser();
};

const fetchUser = async () => {
  try {
    const response = await getUser();

    store.dispatch(
      actions.setUserData({
        user: {
          id: response.data.data.response_object.id,
          email: response.data.data.response_object.email,
          last_name: response.data.data.response_object.last_name,
          first_name: response.data.data.response_object.first_name,
          user_name: response.data.data.response_object.user_name,
          registered: response.data.data.response_object.registered,
          updated_at: response.data.data.response_object.updated_at,
          avatar_url: response.data.data.response_object.avatar_url,
          created_at: response.data.data.response_object.created_at,
        },
      })
    );
    await getStoreData();
    await PushNotificationsService.initialize();
  } catch (e: any) {
    if (e?.response?.status === 401) {
      await createNewUser();
    }
  }
};

const createNewUser = async () => {
  const { identifier } = await Device.getId();

  try {
    const response = await createUser({ phone_uuid: identifier });
    store.dispatch(
      actions.setUserData({
        user: {
          id: response.data.data.response_object.id,
          email: response.data.data.response_object.email,
          last_name: response.data.data.response_object.last_name,
          first_name: response.data.data.response_object.first_name,
          user_name: response.data.data.response_object.user_name,
          created_at: response.data.data.response_object.created_at,
          registered: false,
          updated_at: undefined,
        },
      })
    );
    await getStoreData();
  } catch (e) {
    /* empty */
  }
};

const signUpUser = async (data: ISignUpUser) => {
  try {
    await userSignUp(data);
    await signInUser({
      email: data.email,
      password: data.password,
    });
  } catch (e) {
    return e;
  }
};

const signInUser = async (data: ISignInUser) => {
  try {
    const response = await userSignIn(data);

    await AuthService.setTokens(response.data.data.response_object.access_token, response.data.data.response_object.refresh_token);

    clearStoreData();

    await fetchUser();
  } catch (e) {
    return e;
  }
};

const signOutUser = async (sync = true) => {
  try {
    const user = store.getState().app.user;

    if (!user || !user?.registered) {
      return;
    }
    if (sync) {
      await userSignOut();
    }
    await AuthService.clearTokens();

    clearStoreData();

    store.dispatch(
      actions.setUserData({
        user: {
          ...user,
          avatar_url: '',
          email: '',
          first_name: '',
          last_name: '',
          registered: false,
          updated_at: '',
          user_name: '',
        },
      })
    );
  } catch (error) {
    return error;
  }
};

const getStoreData = async () => {};
const clearStoreData = () => {};

const resetUserPassword = async (email: string) => {
  try {
    await resetPassword(email);
  } catch (error) {
    return error;
  }
};

const setAppLoading = (loading: boolean) => {
  store.dispatch(actions.setLoading(loading));
};

const setOffline = (isOffline: boolean) => {
  store.dispatch(actions.setOffline(isOffline));
};

const saveScreenSettings = (data: any) => {
  store.dispatch(actions.updateSettings(data));
  saveSettingsData().then();
};

const saveSettingsData = async () => {
  const { app } = store.getState();

  await DeviceStoreService.setData(app.settings);
};

const onSwitchPushNotifications = async (checked: boolean) => {
  const { app } = store.getState();
  const userSettings = { ...app.settings.userSettings };

  if (!userSettings.enable_push) {
    const success = await PushNotificationsService.checkPermissions();

    if (!success) {
      return;
    }
    const fsmToken = PushNotificationsService.getFSMToken();

    if (!fsmToken) {
      await PushNotificationsService.register();
    }
  }

  try {
    userSettings.enable_push = checked;
    store.dispatch(
      actions.updateUserSettings({
        enable_push: checked,
      })
    );
    await patchUserSettings(userSettings);
  } catch (e) {
    store.dispatch(
      actions.updateUserSettings({
        enable_push: !checked,
      })
    );
  }
};

const appActions = {
  signUpUser,
  signInUser,
  signOutUser,
  resetUserPassword,
  setAppLoading,
  fetchInitialData,
  fetchUser,
  setOffline,
  saveScreenSettings,
  onSwitchPushNotifications,
};

export default appActions;
