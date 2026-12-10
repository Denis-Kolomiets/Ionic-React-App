import { REST_API } from '@src/shared/constants/app';
import http from '@src/services/http';
import { IResponse } from '@src/shared/interface/response';
import { IDeviceInfo, IUserSettings } from '@src/shared/interface/user-settings';

export const getUserSettings = async (): Promise<IResponse<IUserSettings>> => {
  return await http.get(`${REST_API}/v1/settings`);
};

export const patchUserSettings = async (data: IUserSettings): Promise<IResponse<IUserSettings>> => {
  return await http.patch(`${REST_API}/v1/settings`, data);
};

export const updateDeviceInfo = async (data: IDeviceInfo): Promise<IResponse<IDeviceInfo>> => {
  return await http.post(`${REST_API}/v1/device_infos`, data);
};
