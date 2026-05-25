import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from '@expo/vector-icons/FontAwesome';

interface DashboardStatsProps {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
  onShare?: () => void;
}

export function DashboardStats({ total, completed, pending, overdue, onShare }: DashboardStatsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Dashboard</Text>
        {onShare ? (
          <TouchableOpacity onPress={onShare} style={styles.shareButton}>
            <Icon name="share-alt" size={18} color="#4a00b0" />
            <Text style={styles.shareLabel}>Share</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      <View style={styles.grid}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{total}</Text>
          <Text style={styles.cardLabel}>Total Tasks</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{completed}</Text>
          <Text style={styles.cardLabel}>Completed</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{pending}</Text>
          <Text style={styles.cardLabel}>Pending</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{overdue}</Text>
          <Text style={styles.cardLabel}>Overdue</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#f0eaff',
    borderRadius: 20,
    gap: 6,
    shadowColor: '#4a00b0',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  shareLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4a00b0',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4a00b0',
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
});
