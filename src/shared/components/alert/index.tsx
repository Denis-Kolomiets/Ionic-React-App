import { AlertButton, IonAlert } from '@ionic/react';

interface IAlertWindow {
  trigger?: string;
  header?: string;
  buttons?: Array<AlertButton>;
}

const AlertWindow: React.FC<IAlertWindow> = ({ trigger, header, buttons }) => {
  return (
    <IonAlert
      header={header}
      trigger={trigger}
      buttons={buttons}
      onDidDismiss={({ detail }) => console.log(`Dismissed with role: ${detail.role}`)}></IonAlert>
  );
};

export default AlertWindow;
