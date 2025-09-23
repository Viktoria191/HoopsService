import { useAppSelector } from '../hooks';
import { RootState } from '../types';

const selectUserState = (state: RootState) => state.user;

const useUser = () => useAppSelector(selectUserState).data;

const useUserLoading = () => useAppSelector(selectUserState).loading;

const useUserError = () => useAppSelector(selectUserState).error;

const useUserName = () => {
  const user = useAppSelector(selectUserState).data;
  return {
    middleName: user?.middleName || '',
    firstName: user?.firstName || '',
    secondName: user?.secondName || '',
    fullName:
      [user?.middleName, user?.firstName, user?.secondName]
        .filter(Boolean)
        .join(' ') || 'Не указано',
  };
};

const useUserContacts = () => {
  const user = useAppSelector(selectUserState).data;
  return {
    phoneNumber: user?.phoneNumber || 'Не указан',
    email: user?.email || 'Не указан',
    inn: user?.inn || 'Не указан',
  };
};

const useUserProfilePic = () => {
  const user = useAppSelector(selectUserState).data;
  return user?.profilePic?.[0]?.url || null;
};

const useUserProfessions = () => {
  const user = useAppSelector(selectUserState).data;
  return user?.professions || [];
};

const useUserProfile = () => {
  const userState = useAppSelector(selectUserState);
  return {
    user: userState.data,
    loading: userState.loading,
    error: userState.error,
    hasData: !!userState.data,
  };
};

export {
  useUser,
  useUserLoading,
  useUserError,
  useUserName,
  useUserContacts,
  useUserProfilePic,
  useUserProfessions,
  useUserProfile,
};
