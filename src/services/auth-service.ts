import { refreshToken } from '@src/endpoints/user';
import DeviceStoreService from './device-store';

class OAuth {
  private useRefreshToken: boolean = true;
  private accessToken: string | undefined;
  private refreshToken: string | undefined;

  setTokens = async (accessToken: string, refreshToken: string) => {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.useRefreshToken = true;

    await DeviceStoreService.setTokens(accessToken, refreshToken);
  };

  clearTokens = async () => {
    this.accessToken = undefined;
    this.refreshToken = undefined;
    this.useRefreshToken = false;

    await DeviceStoreService.clearTokens();
  };

  setSavedTokens = async () => {
    const tokens = await DeviceStoreService.getTokens();

    if (!tokens) {
      return;
    }
    this.accessToken = tokens.accessToken;
    this.refreshToken = tokens.refreshToken;
  };

  getTokens = () => {
    return {
      accessToken: this.accessToken,
      refreshToken: this.refreshToken,
    };
  };

  onRefreshToken = async (onSuccess: any, onError: any): Promise<any> => {
    if (!this.useRefreshToken) {
      return;
    }

    try {
      const response = await refreshToken(this.refreshToken);

      if (!response.data?.data?.response_object) {
        return;
      }
      await this.setTokens(response.data?.data.response_object.access_token, response.data?.data.response_object.refresh_token);

      onSuccess();
    } catch (e) {
      this.useRefreshToken = false;
      return onError(e);
    }
  };
}

const AuthService = new OAuth();

export default AuthService;
