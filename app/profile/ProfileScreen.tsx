import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Platform,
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

const ProfileScreen = () => {
  const dispatch = useAppDispatch();

  const { loading, error, hasData } = useUserProfile();
  const userName = useUserName();
  const profilePic = useUserProfilePic();

  useEffect(() => {
    dispatch(getUserAction());
  }, [dispatch]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Загрузка профиля...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Ошибка: {error}</Text>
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
    <ScrollView style={styles.container}>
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
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
    fontSize: 16,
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
  },
  section: {
    backgroundColor: 'white',
    marginBottom: 10,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

export { ProfileScreen };
