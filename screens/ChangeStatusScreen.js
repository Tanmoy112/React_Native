import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { employees } from '../data/employees';

const StatusOption = ({ status, isSelected, onPress }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return '#4CAF50';
      case 'On Leave':
        return '#FF9800';
      case 'Inactive':
        return '#F44336';
      default:
        return '#9E9E9E';
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.statusOption,
        isSelected && styles.statusOptionSelected,
        { borderColor: getStatusColor(status) },
      ]}
      onPress={onPress}
    >
      <View style={[styles.statusDot, { backgroundColor: getStatusColor(status) }]} />
      <Text style={styles.statusOptionText}>{status}</Text>
    </TouchableOpacity>
  );
};

const ChangeStatusScreen = () => {
  const [selectedEmployees, setSelectedEmployees] = useState({});

  const handleStatusChange = (employeeId, newStatus) => {
    setSelectedEmployees((prev) => ({
      ...prev,
      [employeeId]: newStatus,
    }));
    Alert.alert('Success', `Status updated to ${newStatus}`, [{ text: 'OK' }]);
  };

  const renderEmployee = ({ item }) => {
    const currentStatus = selectedEmployees[item.id] || item.status;
    const statusOptions = ['Active', 'On Leave', 'Inactive'];

    return (
      <View style={styles.employeeCard}>
        <View style={styles.employeeInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {item.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.employeeDetails}>
            <Text style={styles.employeeName}>{item.name}</Text>
            <Text style={styles.employeePosition}>{item.position}</Text>
          </View>
        </View>
        <View style={styles.statusSection}>
          <Text style={styles.statusLabel}>Current Status: {currentStatus}</Text>
          <View style={styles.statusOptions}>
            {statusOptions.map((status) => (
              <StatusOption
                key={status}
                status={status}
                isSelected={currentStatus === status}
                onPress={() => handleStatusChange(item.id, status)}
              />
            ))}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Change Employee Status</Text>
        <Text style={styles.subtitle}>Select status for employees</Text>
      </View>
      <FlatList
        data={employees}
        keyExtractor={(item) => item.id}
        renderItem={renderEmployee}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  listContent: {
    padding: 15,
  },
  employeeCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  employeeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  employeeDetails: {
    flex: 1,
  },
  employeeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  employeePosition: {
    fontSize: 14,
    color: '#666',
  },
  statusSection: {
    marginTop: 10,
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  statusOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    backgroundColor: '#F9F9F9',
    flex: 1,
    marginHorizontal: 4,
  },
  statusOptionSelected: {
    backgroundColor: '#E3F2FD',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
});

export default ChangeStatusScreen;

