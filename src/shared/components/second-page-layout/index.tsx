import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonRouter,
} from '@ionic/react';
import { trash as TrashIcon } from 'ionicons/icons';
import styles from './style.module.scss';
import AlertWindow from '../alert';

interface ISecondPageLayout {
  children?: JSX.Element;
  title?: string;
  onDelete?: () => void;
  deleteItem?: boolean;
}

const SecondPageLayout: React.FC<ISecondPageLayout> = ({ children, title, onDelete, deleteItem = false }) => {
  const router = useIonRouter();
  const navigateBack = () => {
    if (router.canGoBack()) {
      router.goBack();
    }
  };

  return (
    <IonPage className={styles.pageLayout}>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start" onClick={navigateBack}>
            <IonBackButton />
          </IonButtons>
          <IonTitle>{title}</IonTitle>
          {deleteItem && (
            <>
              <IonButtons slot="end" id="present-confirm">
                <IonButton color={'danger'}>
                  <IonIcon icon={TrashIcon} slot="icon-only" />
                </IonButton>
              </IonButtons>
              <AlertWindow
                header="Confirm"
                trigger="present-confirm"
                buttons={[
                  {
                    text: 'Cancel',
                    role: 'cancel',
                    handler: () => {
                      console.log('Alert canceled');
                    },
                  },
                  {
                    text: 'OK',
                    role: 'confirm',
                    handler: onDelete,
                  },
                ]}
              />
            </>
          )}
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">{children}</IonContent>
    </IonPage>
  );
};

export default SecondPageLayout;
