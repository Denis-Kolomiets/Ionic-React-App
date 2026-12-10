import { Capacitor } from '@capacitor/core';
import { Dialog } from '@capacitor/dialog';
import { PushNotifications } from '@capacitor/push-notifications';

import { PushNotificationSchema, RegistrationError, Token } from '@capacitor/push-notifications/dist/esm/definitions';

import appActions from '@src/store/actions/app';

import { updateDeviceInfo } from '@src/endpoints/user-settings';
import store from '@src/store';

class PNotifications {
  private FSMToken?: string;

  private registration = async (token: Token) => {
    console.info('Registration token: ', token.value);
    this.FSMToken = token.value;
    await updateDeviceInfo({
      device_type: Capacitor.getPlatform(),
      fcm_token: token.value,
    });
  };

  private registrationError = (err: RegistrationError) => {
    console.error('Registration error: ', err.error);
  };

  private pushNotificationReceived = (notification: PushNotificationSchema) => {
    console.log('Push notification received: ', notification);
  };

  initialize = async () => {
    if (!['ios', 'android'].includes(Capacitor.getPlatform())) {
      return;
    }
    PushNotifications.addListener('registration', this.registration);
    PushNotifications.addListener('registrationError', this.registrationError);
    PushNotifications.addListener('pushNotificationReceived', this.pushNotificationReceived);
    await this.register();
  };

  getFSMToken = () => {
    return this.FSMToken;
  };

  register = async () => {
    if (!['ios', 'android'].includes(Capacitor.getPlatform())) {
      return;
    }
    const success = await this.checkPermissions(true);

    if (success) {
      await PushNotifications.register();
    }
  };

  checkPermissions = async (initialize?: boolean): Promise<boolean> => {
    let permStatus = await PushNotifications.checkPermissions();
    if (permStatus.receive === 'prompt') {
      permStatus = await PushNotifications.requestPermissions();
      if (permStatus.receive !== 'granted') {
        const enablePush = store.getState().app.settings.userSettings.enable_push;
        if (enablePush) {
          await appActions.onSwitchPushNotifications(false);
        }
      }
    }

    if (permStatus.receive === 'granted') {
      return true;
    }
    if (!initialize) {
      await Dialog.alert({
        title: 'Permissions denied',
        message: 'Check device notifications settings',
      });
    }
    return false;
  };

  getDeliveredNotifications = async () => {
    const notificationList = await PushNotifications.getDeliveredNotifications();
    console.log('delivered notifications', notificationList);
  };
}

const PushNotificationsService = new PNotifications();

export default PushNotificationsService;
