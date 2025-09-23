import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useUserProfessions } from '../store/user/selectors';

const ProfessionInfo = () => {
  const professions = useUserProfessions();

  return (
    <View>
      {professions.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Профессии</Text>
          {professions.map((profession, index) => (
            <View key={index} style={styles.professionItem}>
              <Text style={styles.professionName}>{profession.name}</Text>
              <Text style={styles.rate}>
                Ставка: {profession.rateMin} - {profession.rateMax} руб.
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export { ProfessionInfo };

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
  professionItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  professionName: {
    fontWeight: '600',
    fontSize: 16,
  },
  rate: {
    color: '#666',
    fontSize: 14,
  },
});
