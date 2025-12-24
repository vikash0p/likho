'use client';

import { useUser } from '@/src/store/redux-toolkit/hooks';

const HomeContainer = () => {
  const { user } = useUser();
  return (
    <div>
      <pre className="text-wrap">{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
};

export default HomeContainer;
