import axios, { AxiosInstance, CreateAxiosDefaults } from 'axios';

import appActions, { getDeviceId } from '@src/store/actions/app';
import AuthService from '@src/services/auth-service';

enum ERROR_CODES {
  InvalidToken = 'Invalid access token',
}

const handleError = (error: any, message: any) => {
  if (error.config.showError) {
    // TODO: temporary disabled
    // enqueueSnackbar(getErrorMessage(error), {
    //   variant: 'error',
    //   autoHideDuration: 3000,
    // });
  }

  return Promise.reject({
    ...error,
    message,
  });
};

const onSuccess = (response: any) => {
  if (response.config.requestAbort) {
    // RequestAbort.clear(response.config.requestAbort, true);
  }
  if (response.config.showError && response.data.errors) {
    // show message
  }
  return response;
};

const onError = async (error: any) => {
  if (axios.isCancel(error)) {
    return Promise.reject({ ...error, canceled: true });
  }

  if (error.request.status === 401) {
    await appActions.signOutUser(false);

    if (error.response.data?.message === ERROR_CODES.InvalidToken) {
      await AuthService.clearTokens();
    }

    if (error.response.data?.data?.errors?.expired_access_token) {
      return AuthService.onRefreshToken(
        () => instance({ ...error.config, _retry: true }),
        () => handleError(error, 'Refresh token error')
      );
    }
  }

  if (error.code === 'ECONNABORTED') {
    return handleError(error, 'Timeout error');
  }

  if (error.request.status === 0) {
    return handleError(error, 'No internet connection');
  }

  if (error.message) {
    return handleError(error, error.message);
  }

  if (!error.response) {
    return handleError(error, 'Internal error');
  }

  return Promise.reject({ ...error });
};

interface IAxiosConfig extends CreateAxiosDefaults {
  showError: boolean;
  requestAbort: any;
  useRefreshToken: boolean;
}

const AxiosConfig: IAxiosConfig = {
  showError: true,
  requestAbort: null,
  useRefreshToken: true,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
};

const instance: AxiosInstance = axios.create(AxiosConfig);

instance.interceptors.request.use((config: any) => {
  const authUuid = getDeviceId();
  const tokens = AuthService.getTokens();
  const headers = { ...config.headers };

  if (tokens.accessToken) {
    headers.Authorization = tokens.accessToken;
  } else {
    headers['Auth-Uuid'] = authUuid;
  }

  return {
    ...config,
    headers,
  };
});

instance.interceptors.response.use(onSuccess, onError);

export default instance;
