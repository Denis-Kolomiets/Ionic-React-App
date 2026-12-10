export interface IUserSettings {
  id?: number | null;
  user_id?: number | null;
  enable_push?: boolean;
  time_zone?: string | null;
}

export interface IDeviceInfo {
  fcm_token: string;
  device_type: 'android' | 'ios' | string;
}
