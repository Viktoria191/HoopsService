import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { InfoRow } from './InfoRow';
import { useUserContacts } from '../store/user/selectors';

const ContactInfo = () => {
  const contacts = useUserContacts();

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Контактная информация</Text>
      <InfoRow label="Email" value={contacts.email} />
      <InfoRow label="Телефон" value={contacts.phoneNumber} />
      <InfoRow label="ИНН" value={contacts.inn} />
    </View>
  );
};

export { ContactInfo };

const styles = StyleSheet.create({
  section: {
    backgroundColor: 'white',
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
