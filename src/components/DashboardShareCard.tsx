import { forwardRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface DashboardShareCardProps {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
  completionRatio: number;
  userName?: string;
  hidden?: boolean;
}

export const DashboardShareCard = forwardRef<any, DashboardShareCardProps>(
  (
    {
      total,
      completed,
      pending,
      overdue,
      completionRatio,
      userName = 'User',
      hidden = false,
    },
    ref,
  ) => {
    const percentage = Math.round(completionRatio * 100) || 0;
    const date = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    return (
      <View style={hidden ? styles.offScreen : styles.visible}>
        <View ref={ref} collapsable={false}>
          <View style={[styles.card, hidden ? styles.hiddenCard : styles.visibleCard]}>
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Text style={styles.appName}>TaskManager</Text>
                <Text style={styles.dateText}>{date}</Text>
              </View>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>
                  {userName.charAt(0).toUpperCase()}
                </Text>
              </View>
            </View>

            <Text style={styles.greeting}>
              Hey {userName}! Here's your task summary.
            </Text>

            <View style={styles.grid}>
              <StatCard label="Total Tasks" value={total} color="#4a00b0" icon="T" />
              <StatCard label="Completed" value={completed} color="#2e7d32" icon="C" />
              <StatCard label="Pending" value={pending} color="#e65100" icon="P" />
              <StatCard label="Overdue" value={overdue} color="#c62828" icon="O" />
            </View>

            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Overall Progress</Text>
                <Text style={styles.progressValue}>{percentage}%</Text>
              </View>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${percentage}%` }]} />
              </View>
              <Text style={styles.progressCaption}>
                {completed} of {total} tasks completed
              </Text>
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Shared via TaskManager App</Text>
            </View>
          </View>
        </View>
      </View>
    );
  },
);

interface StatCardProps {
  label: string;
  value: number;
  color: string;
  icon: string;
}

function StatCard({ label, value, color, icon }: StatCardProps) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  visible: {
    width: '100%',
    alignItems: 'center',
  },
  offScreen: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 360,
    zIndex: -1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  visibleCard: {
    width: '100%',
    maxWidth: 360,
  },
  hiddenCard: {
    width: 360,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerLeft: {
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#4a00b0',
    letterSpacing: 0.5,
  },
  dateText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4a00b0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  greeting: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 10,
  },
  statCard: {
    backgroundColor: '#f8f5ff',
    borderRadius: 14,
    padding: 14,
    width: '47%',
    alignItems: 'center',
  },
  statIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    color: '#4a00b0',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: 6,
  },
  statValue: {
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
  },
  progressSection: {
    backgroundColor: '#f8f5ff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  progressValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#4a00b0',
  },
  track: {
    height: 12,
    backgroundColor: '#e0d7f7',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  fill: {
    height: '100%',
    backgroundColor: '#4a00b0',
    borderRadius: 6,
  },
  progressCaption: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#f0eaff',
    paddingTop: 14,
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 12,
    color: '#bbb',
    letterSpacing: 0.3,
  },
});
