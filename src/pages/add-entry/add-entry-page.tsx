import { IonImg, IonInput, IonItem, IonLabel, IonList, IonTextarea } from '@ionic/react';
import SecondPageLayout from '../../shared/components/second-page-layout';
import { useEffect, useRef, useState } from 'react';
import PillButton from '../../shared/components/buttons/pill-button';
import { firestore, storage } from '../../firebase';
import { useAuth } from '../../context/auth';
import { useHistory } from 'react-router';
import defImg from '../../assets/image/png/default.jpg';

import styles from './style.module.scss';

interface IAddEntryPage {}

const savePicture = async (blobUrl: string, userId?: string) => {
  const pictureRef = storage.ref(`/users/${userId}/pictures/${Date.now()}`);
  const response = await fetch(blobUrl);
  const blob = await response.blob();
  const snapshot = await pictureRef.put(blob);
  const url = await snapshot.ref.getDownloadURL();

  return url;
};

const AddEntryPage: React.FC<IAddEntryPage> = () => {
  const history = useHistory();
  const { userId } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<any>({
    title: '',
    date: null,
    description: '',
    img_file: null,
  });

  const onChangeForm = (key: string, value: any) => {
    setForm({
      ...form,
      [key]: value,
    });
  };

  useEffect(
    () => () => {
      if (form.img_file === null) return;
      if (form.img_file.startsWith('blob:')) {
        URL.revokeObjectURL(form.img_file);
      }
    },
    [form.img_file]
  );

  const handleFileChange = (event: any) => {
    if (event.nativeEvent.target.files.length > 0) {
      const file = event.nativeEvent.target.files.item(0);
      const pictureUrl = URL.createObjectURL(file);
      onChangeForm('img_file', pictureUrl);
    }
  };

  const onSave = async () => {
    const entriesRef = firestore.collection('users').doc(userId).collection('entries');
    const entryData = { ...form, timestamp: new Date().valueOf() };
    if (entryData.img_file.startsWith('blob:')) {
      entryData.img_file = await savePicture(form.img_file, userId);
    }
    await entriesRef.add(entryData);
    history.goBack();
  };

  return (
    <SecondPageLayout title={'Add New Entry'}>
      <div className={styles.main}>
        <IonList>
          <IonItem>
            <IonInput
              label="Title"
              labelPlacement="stacked"
              type="text"
              value={form.title}
              onIonInput={(value) => onChangeForm('title', value.target.value)}></IonInput>
          </IonItem>
          <IonItem>
            <IonLabel>Pictures</IonLabel>
            <IonImg src={form.img_file ? form.img_file : defImg} alt="add img" onClick={() => fileInputRef.current?.click()} />
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} id="file-upload" hidden />
            {/* <IonInput
              label="Title"
              labelPlacement="stacked"
              type="text"
              value={form.title}
              onIonInput={(value) => onChangeForm('title', value.target.value)}></IonInput> */}
          </IonItem>
          <IonItem>
            <IonTextarea
              label="Description"
              labelPlacement="stacked"
              value={form.description}
              onIonInput={(value) => onChangeForm('description', value.target.value)}></IonTextarea>
          </IonItem>
          <IonItem>
            <IonTextarea
              label="Description"
              labelPlacement="stacked"
              value={form.description}
              onIonInput={(value) => onChangeForm('description', value.target.value)}></IonTextarea>
          </IonItem>
          <IonItem>
            <IonTextarea
              label="Description"
              labelPlacement="stacked"
              value={form.description}
              onIonInput={(value) => onChangeForm('description', value.target.value)}></IonTextarea>
          </IonItem>
          <IonItem>
            <IonTextarea
              label="Description"
              labelPlacement="stacked"
              value={form.description}
              onIonInput={(value) => onChangeForm('description', value.target.value)}></IonTextarea>
          </IonItem>
        </IonList>
        <PillButton text="SAVE" onPress={onSave} />
      </div>
    </SecondPageLayout>
  );
};

export default AddEntryPage;
