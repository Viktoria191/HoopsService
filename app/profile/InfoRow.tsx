import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type InfoProps = {
  label: string;
  value?: string;
};

const InfoRow = ({ label, value }: InfoProps) => (
  <View style={styles.infoRow}>
    <Text style={styles.label}>{label}:</Text>
    <Text style={styles.value}>{value || 'Не указано'}</Text>
  </View>
);

export { InfoRow };

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontWeight: '600',
    color: '#666',
  },
  value: {
    flex: 1,
    textAlign: 'right',
  },
});
