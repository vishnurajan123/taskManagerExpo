import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_ROUTES } from '@constants';
import { useUserStore } from '@store';

export function useProfile() {
  const navigation = useNavigation<any>();
  const logout = useUserStore((state) => state.logout);
  const user = useUserStore((state) => state.user);
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    email: user?.email ?? 'user@example.com',
    phone: '+1 234 567 8900',
  });

  const toggleEdit = () => {
    if (isEditing) {
    }
    setIsEditing(prev => !prev);
  };

  const updateEmail = (text: string) => setUserData(prev => ({ ...prev, email: text }));
  const updatePhone = (text: string) => setUserData(prev => ({ ...prev, phone: text }));

  const handleLogout = async () => {
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: SCREEN_ROUTES.LOGIN }],
    });
  };

  return {
    isEditing,
    userData,
    toggleEdit,
    updateEmail,
    updatePhone,
    handleLogout,
  };
}
