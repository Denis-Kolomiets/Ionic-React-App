import { configureStore } from '@reduxjs/toolkit';
import app, { IAppState } from './reducers/app';

export interface IStore {
  app: IAppState;
}

export default configureStore({
  reducer: {
    app,
  },
});
