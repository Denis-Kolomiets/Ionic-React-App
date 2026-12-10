import { IonButton, IonButtons, IonContent, IonHeader, IonModal, IonTitle, IonToolbar } from '@ionic/react';
import { useEffect, useRef, useState } from 'react';

interface IModalWindowLayout {
  trigger: string;
  refPage: any;
}

const ModalWindowLayout: React.FC<IModalWindowLayout> = ({ trigger, refPage }) => {
  const modalRef = useRef<HTMLIonModalElement>(null);
  const [presentingElement, setPresentingElement] = useState<HTMLElement | null>(null);

  const dismiss = () => {
    modalRef.current?.dismiss();
  };

  useEffect(() => {
    setPresentingElement(refPage.current);
  }, []);

  return (
    <IonModal ref={modalRef} trigger={trigger} presentingElement={presentingElement!}>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Modal</IonTitle>
          <IonButtons slot='end'>
            <IonButton onClick={() => dismiss()}>Close</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className='ion-padding'>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni illum quidem recusandae ducimus quos reprehenderit. Veniam,
          molestias quos, dolorum consequuntur nisi deserunt omnis id illo sit cum qui. Eaque, dicta.
        </p>
      </IonContent>
    </IonModal>
  );
};

export default ModalWindowLayout;
