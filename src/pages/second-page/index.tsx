import { IonButton } from '@ionic/react';
import MainPageLayout from '@src/shared/components/main-page-layout';

interface ISecondPage {}

const SecondPage: React.FC<ISecondPage> = () => {
  const onLogout = () => {};
  return (
    <MainPageLayout title='My Second Page'>
      <IonButton color='medium' expand='block' onClick={onLogout}>
        Logout
      </IonButton>
    </MainPageLayout>
  );
};

export default SecondPage;
