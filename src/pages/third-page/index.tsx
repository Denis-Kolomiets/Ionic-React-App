import MainPageLayout from '@src/shared/components/main-page-layout';
import { useRef } from 'react';

interface IThirdPage {}

const ThirdPage: React.FC<IThirdPage> = () => {
  const page = useRef(null);

  return <MainPageLayout title='My Third Page' refPage={page}></MainPageLayout>;
};

export default ThirdPage;
