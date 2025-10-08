import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useRouter } from 'next/router';

const withRoleProtection = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
  allowedRole: string
) => {
  const Wrapper: React.FC<P> = (props) => {
    const router = useRouter();
    const reduxUserType = useSelector((state: RootState) => state.auth.user?.user_type);
    const [userType, setUserType] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      if (typeof window !== 'undefined') {
        const storedUser = localStorage.getItem('user');
        const parsedUser = storedUser ? JSON.parse(storedUser) : null;
        setUserType(reduxUserType || parsedUser?.user_type || null);
        setIsLoading(false);
      }
    }, [reduxUserType]);

    useEffect(() => {
      if (!isLoading && userType && userType !== allowedRole) {
        router.push('/');
      }
    }, [userType, router, isLoading]);

    if (typeof window !== 'undefined' && !isLoading) {
      if (!userType || userType !== allowedRole) {
        router.push('/login');
        return null;
      }
    }

    if (isLoading) {
      return null; // Render nothing while loading
    }

    return <WrappedComponent {...props} />;
  };

  return Wrapper;
};

export default withRoleProtection;
