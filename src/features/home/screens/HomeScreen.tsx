import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../../navigation/types';
import { supabase } from '../../../config/supabase';
import { COLORS } from '../../../theme/colors';

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProps>();

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Studio</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate('Editor')}>
          <Text style={styles.createButtonText}>+ Nouveau Projet</Text>
        </TouchableOpacity>
        
        <Text style={styles.sectionTitle}>Projets récents</Text>
        <Text style={styles.emptyText}>Aucun projet pour le moment. Commencez à monter !</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border, width: '100%' },
  logo: { color: COLORS.textPrimary, fontSize: 22, fontWeight: 'bold' },
  logoutButton: { padding: 8, borderRadius: 8, backgroundColor: COLORS.surface },
  logoutText: { color: COLORS.error, fontSize: 14, fontWeight: '600' },
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  createButton: { backgroundColor: COLORS.surfaceSecondary, borderStyle: 'dashed', borderWidth: 2, borderColor: COLORS.primary, padding: 24, borderRadius: 16, alignItems: 'center', marginBottom: 32 },
  createButtonText: { color: COLORS.primary, fontSize: 18, fontWeight: 'bold' },
  sectionTitle: { color: COLORS.textPrimary, fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  emptyText: { color: COLORS.textSecondary, fontSize: 14, textAlign: 'center', marginTop: 16 },
});