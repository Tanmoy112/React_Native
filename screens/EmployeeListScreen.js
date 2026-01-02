import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { employees } from '../data/employees';
import EmployeeListItem from '../components/EmployeeListItem';
import EmployeeProfileSheet from '../components/EmployeeProfileSheet';

const EmployeeListScreen = () => {
  const bottomSheetRef = useRef(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const handleEmployeePress = (employee) => {
    setSelectedEmployee(employee);
    bottomSheetRef.current?.expand();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Employees</Text>
        <Text style={styles.subtitle}>{employees.length} employees</Text>
      </View>
      <FlatList
        data={employees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EmployeeListItem
            employee={item}
            onPress={() => handleEmployeePress(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
      <EmployeeProfileSheet ref={bottomSheetRef} employee={selectedEmployee} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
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
    paddingVertical: 10,
  },
});

export default EmployeeListScreen;

