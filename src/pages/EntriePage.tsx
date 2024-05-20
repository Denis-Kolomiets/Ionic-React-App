import { useParams } from 'react-router';
import SecondPageLayout from '../shared/components/second-page-layout';
import { firestore } from '../firebase';
import { useEffect, useState } from 'react';
import { IEntry, toEntry } from '../shared/interface/models';
import { useAuth } from '../context/auth';
import { IonImg, useIonRouter } from '@ionic/react';
import dayjs from 'dayjs';

interface IEntriesPage {}

interface RouteParams {
  id: string;
}
const EntriesPage: React.FC<IEntriesPage> = () => {
  const { id } = useParams<RouteParams>();
  const { userId } = useAuth();
  const [entry, setEntry] = useState<IEntry>();

  const router = useIonRouter();

  useEffect(() => {
    const entryRef = firestore.collection('users').doc(userId).collection('entries').doc(id);
    entryRef.get().then((item) => {
      setEntry(toEntry(item));
    });
  }, [id, userId]);

  const handleDelete = async () => {
    const entryRef = firestore.collection('users').doc(userId).collection('entries').doc(id);
    await entryRef.delete();
    router.goBack();
  };

  return (
    <SecondPageLayout title={`${dayjs(entry?.timestamp).format('MMM D, YYYY')}`} deleteItem onDelete={handleDelete}>
      <>
        <h2>{entry?.title}</h2>
        <p>{entry?.description}</p>
        <IonImg src={entry?.img_file} />
      </>
    </SecondPageLayout>
  );
};

export default EntriesPage;
