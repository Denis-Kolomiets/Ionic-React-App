import { IonItem, IonList } from '@ionic/react';
import MainPageLayout from '@src/shared/components/main-page-layout';
import ModalWindowLayout from '@src/shared/components/modal-window-layout';
import { useRef } from 'react';

interface IFirstPage {}

const FirstPage: React.FC<IFirstPage> = () => {
  const page = useRef(null);

  return (
    <MainPageLayout title='My First Page' refPage={page}>
      <>
        <IonList>
          <IonItem id='open-modal-item'>Open modal window</IonItem>
        </IonList>
        <ModalWindowLayout trigger={'open-modal-item'} refPage={page} />
      </>
    </MainPageLayout>
  );
};

export default FirstPage;
