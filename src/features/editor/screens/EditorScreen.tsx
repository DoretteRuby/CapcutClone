import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../../navigation/types';
import { COLORS } from '../../../theme/colors';

export default function EditorScreen() {
  const navigation = useNavigation<NavigationProps>();

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>✕ Quitter</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.exportButton}>
          <Text style={styles.exportText}>Exporter</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.previewContainer}>
        <Text style={styles.placeholderText}>Zone de prévisualisation vidéo</Text>
      </View>

      <View style={styles.timelineContainer}>
        <Text style={styles.placeholderText}>Timeline de montage professionnel</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border, width: '100%' },
  backText: { color: COLORS.textPrimary, fontSize: 16 },
  exportButton: { backgroundColor: COLORS.primary, paddingVertical: 6, paddingHorizontal: 16, borderRadius: 8 },
  exportText: { color: '#000000', fontWeight: 'bold' },
  previewContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000000' },
  timelineContainer: { height: 250, backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: COLORS.border, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { color: COLORS.textSecondary, fontSize: 14 },
});