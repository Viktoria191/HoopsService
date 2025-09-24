import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Platform,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import {
  useUserProfile,
  useUserName,
  useUserProfilePic,
} from '../store/user/selectors';
import { getUserAction } from '../store/user/actions';
import { useAppDispatch } from '../store/hooks';
import { ContactInfo } from './ContactInfo';
import { ProfessionInfo } from './ProfessionInfo';
import { useAuthGuard } from '../auth/hooks/useAuthGuard';
import { logoutAction } from '../store/auth/actions';

import { clearAuthData } from '../store/auth/slice';

const ProfileScreen = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAuthGuard();
  const { loading, hasData } = useUserProfile();
  const userName = useUserName();
  const profilePic = useUserProfilePic();

  const [refreshing, setRefreshing] = useState(false);

  const loadUserData = async () => {
    try {
      await dispatch(getUserAction());
    } catch (error) {
      console.error('Ошибка загрузки профиля:', error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadUserData();
    }
  }, [isAuthenticated, dispatch]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await loadUserData();
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert('Выход из аккаунта', 'Вы уверены, что хотите выйти?', [
      {
        text: 'Отмена',
        style: 'cancel',
      },
      {
        text: 'Выйти',
        style: 'destructive',
        onPress: async () => {
          try {
            await dispatch(logoutAction());
            dispatch(clearAuthData());
          } catch (error) {
            console.error('Logout error:', error);
            Alert.alert('Ошибка', 'Не удалось выйти из аккаунта');
          }
        },
      },
    ]);
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.center}>
        <Text>Доступ запрещен. Пожалуйста, авторизуйтесь.</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Загрузка профиля...</Text>
      </View>
    );
  }

  if (!hasData) {
    return (
      <View style={styles.center}>
        <Text>Данные пользователя не найдены</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.avatarSection}>
        {profilePic ? (
          <Image source={{ uri: profilePic }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>
              {userName.firstName?.[0] || 'П'}
            </Text>
          </View>
        )}
        <Text style={styles.name}>{userName.fullName}</Text>
      </View>

      <ContactInfo />
      <ProfessionInfo />
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Выйти</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarSection: {
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 10,
    paddingTop: Platform.select({ ios: 60, android: 20 }),
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#666',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 20,
  },
  logoutButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
  },
  logoutButtonText: {
    color: 'red',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export { ProfileScreen };
