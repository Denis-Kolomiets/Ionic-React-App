import { Preferences } from '@capacitor/preferences';
import { APP_STORAGE_KEY, APP_STORAGE_AUTH_KEY } from '@src/shared/constants/app';

class DeviceStore {
  getData = async () => {
    try {
      const { value } = await Preferences.get({ key: APP_STORAGE_KEY });

      if (!value) {
        return null;
      }
      return JSON.parse(value);
    } catch (e) {
      return null;
    }
  };

  setData = async (data: object) => {
    await Preferences.set({ key: APP_STORAGE_KEY, value: JSON.stringify(data) });
  };

  setTokens = async (accessToken: string | undefined, refreshToken: string) => {
    await Preferences.set({
      key: APP_STORAGE_AUTH_KEY,
      value: JSON.stringify({
        accessToken,
        refreshToken,
      }),
    });
  };

  clearTokens = async () => {
    await Preferences.remove({ key: APP_STORAGE_AUTH_KEY });
  };

  getTokens = async () => {
    try {
      const { value } = await Preferences.get({ key: APP_STORAGE_AUTH_KEY });

      if (!value) {
        return null;
      }
      return JSON.parse(value);
    } catch (e) {
      return null;
    }
  };

  clearData = async () => {
    await Preferences.clear();
  };
}

const DeviceStoreService = new DeviceStore();

export default DeviceStoreService;
