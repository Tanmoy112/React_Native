import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import CustomDrawer from "./components/CustomDrawer";
import EmployeeListScreen from "./screens/EmployeeListScreen";
import LeaveDetailsScreen from "./screens/LeaveDetailsScreen";
import ChangeStatusScreen from "./screens/ChangeStatusScreen";
import EmployerProfileScreen from "./screens/EmployerProfileScreen";

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2196F3",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          height: 80,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tab.Screen
        name="Employees"
        component={EmployeeListScreen}
        options={{
          tabBarLabel: "Employees",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>👥</Text>
          ),
        }}
      />
      <Tab.Screen
        name="LeaveDetails"
        component={LeaveDetailsScreen}
        options={{
          tabBarLabel: "Leave Details",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>📅</Text>
          ),
        }}
      />
      <Tab.Screen
        name="ChangeStatus"
        component={ChangeStatusScreen}
        options={{
          tabBarLabel: "Change Status",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>⚙️</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.container}>
        <NavigationContainer>
          <Drawer.Navigator
            drawerContent={(props) => <CustomDrawer {...props} />}
            screenOptions={{
              headerShown: true,
              headerStyle: {
                backgroundColor: "#2196F3",
              },
              headerTintColor: "#fff",
              headerTitleStyle: {
                fontWeight: "bold",
              },
            }}
          >
            <Drawer.Screen
              name="MainTabs"
              component={MainTabs}
              options={{
                drawerLabel: "Home",
                title: "Employee Management",
              }}
            />
            <Drawer.Screen
              name="EmployerProfile"
              component={EmployerProfileScreen}
              options={{
                drawerLabel: "My Profile",
                title: "My Profile",
              }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
