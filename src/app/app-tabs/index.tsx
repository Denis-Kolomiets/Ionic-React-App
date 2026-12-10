import { IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs } from '@ionic/react';
import { home, settings, book } from 'ionicons/icons';
import { Redirect, Route } from 'react-router';
import FirstPage from '../../pages/first-page';
import SecondPage from '../../pages/second-page';
import ThirdPage from '../../pages/third-page';

interface IAppTabs {}

const AppTabs: React.FC<IAppTabs> = () => {
  // if (!loggedIn) {
  //   return <Redirect to={'/login'} />;
  // }
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route exact path={'/my/first'} component={FirstPage} />
        <Route exact path={'/my/second'} component={SecondPage} />
        <Route exact path={'/my/third'} component={ThirdPage} />
      </IonRouterOutlet>
      <IonTabBar slot='bottom'>
        <IonTabButton tab='first' href='/my/first'>
          <IonIcon icon={home} />
          <IonLabel>First</IonLabel>
        </IonTabButton>
        <IonTabButton tab='second' href='/my/second'>
          <IonIcon icon={settings} />
          <IonLabel>Second</IonLabel>
        </IonTabButton>
        <IonTabButton tab='third' href='/my/third'>
          <IonIcon icon={book} />
          <IonLabel>Third</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
};

export default AppTabs;
