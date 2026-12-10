import { useEffect } from 'react';

import { IonApp, IonLoading, IonNav, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route, Switch } from 'react-router';

import AppTabs from './app-tabs';
import MenuNav from '../shared/components/menu-nav';
import NavMenuService from '../services/nav-menu';
import AppEntryService from '../services/app-entry';
import LoginPage from '../pages/login';
import SignPage from '../pages/sign-up/SignUp';

setupIonicReact({
  mode: 'ios',
});

const App: React.FC = () => {
  useEffect(() => {
    AppEntryService.init().then();
  }, []);
  // if (loading) {
  //   return <IonLoading isOpen />;
  // }

  return (
    <IonNav
      ref={(nav) => NavMenuService.changeNavigator(nav)}
      root={() => (
        <IonApp>
          <IonReactRouter>
            <Switch>
              <Route exact path={'/login'}>
                <LoginPage />
              </Route>
              <Route exact path={'/sign'}>
                <SignPage />
              </Route>
              <Route path='/my'>
                <AppTabs />
              </Route>
              <Redirect exact path='/' to={'/my/first'} />
            </Switch>
            <MenuNav />
          </IonReactRouter>
        </IonApp>
      )}
    />
  );
};

export default App;
