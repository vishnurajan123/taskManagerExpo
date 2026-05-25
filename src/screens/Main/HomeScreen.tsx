import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { DashboardStats, TaskItem, ProgressBar, DashboardShareCard } from '@components';
import Icon from '@expo/vector-icons/FontAwesome';
import { useHome } from '@hooks';
import { useFocusEffect } from '@react-navigation/native';

export function HomeScreen() {
  const {
    totalTasks,
    completedTasks,
    pendingTasks,
    overdueTasks,
    recentTasks,
    completionRatio,
    isLoading,
    fetchTasks,
    goToNotifications,
    goToEditTask,
    handleShare,
    shareRef,
    user,
  } = useHome();

  useFocusEffect(
    React.useCallback(() => {
      fetchTasks();
    }, [fetchTasks]),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hey, {user?.name}!</Text>
          <Text style={styles.subtitle}>Let's manage your tasks</Text>
        </View>

        <TouchableOpacity onPress={goToNotifications} style={styles.notificationIcon}>
          <Icon name="bell-o" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <FlatList
        ListHeaderComponent={
          <>
            <DashboardStats
              total={totalTasks}
              completed={completedTasks}
              pending={pendingTasks}
              overdue={overdueTasks}
              onShare={handleShare}
            />
            <ProgressBar progress={completionRatio} />
            <Text style={styles.recentTasksTitle}>Recent Tasks</Text>
          </>
        }
        data={recentTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onPress={() => goToEditTask(item)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onRefresh={fetchTasks}
        refreshing={isLoading}
        ListEmptyComponent={
          isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#4a00b0" />
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Icon name="tasks" size={40} color="#d0b8ff" />
              <Text style={styles.emptyText}>No tasks yet</Text>
              <Text style={styles.emptySubText}>Create a task to get started</Text>
            </View>
          )
        }
      />
      <DashboardShareCard
        ref={shareRef}
        hidden
        total={totalTasks}
        completed={completedTasks}
        pending={pendingTasks}
        overdue={overdueTasks}
        completionRatio={completionRatio}
        userName={user?.name}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: '#4a00b0',
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 4,
  },
  notificationIcon: {
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  recentTasksTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 8,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    marginTop: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#999',
  },
});
