import { Network } from '@capacitor/network';

import appActions from '@src/store/actions/app';

class AppEntry {
  init = async () => {
    try {
      this.initListeners();
      await this.getCurrentNetworkStatus();
      await appActions.fetchInitialData();
    } catch (e) {
      /* empty */
    } finally {
      appActions.setAppLoading(false);
    }
  };

  private initListeners = () => {
    Network.addListener('networkStatusChange', this.onNetworkStatusChange);
  };

  private onNetworkStatusChange = (status: { connected: boolean; connectionType: string }) => {
    appActions.setOffline(!status.connected);
  };

  private getCurrentNetworkStatus = async () => {
    const status = await Network.getStatus();
    appActions.setOffline(!status.connected);
  };
}

const AppEntryService = new AppEntry();

export default AppEntryService;
