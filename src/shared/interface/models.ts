import firebase from 'firebase';

export interface IEntry {
  id: string;
  title: string;
  description: string;
  timestamp: number;
  img_file: string;
}

export const toEntry = (doc: firebase.firestore.DocumentSnapshot): IEntry => {
  return {
    id: doc.id,
    ...doc.data(),
  } as IEntry;
};
