import {createDrawerNavigator} from '@react-navigation/drawer';
import React from 'react';
import HelpSCreen from '../screens/helpScreen';
import ProfileScreen from '../screens/profileScreen';
import StudentScreen from '../screens/studentSCreen';
import DrawerScreen from './drwaerScren';
const Drawer = createDrawerNavigator();
export const DrawerTab = ({route}) => {
  const {student, clickCount} = route.params;
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerStyle: {width: '60%'},
        headerShown: false,
        drawerPosition: 'left',
        drawerType: 'front',
      }}
      drawerContent={props => (
        <DrawerScreen {...props} route={{params: {student}}} />
      )}>
      <Drawer.Screen
        name="Studenthome"
        options={{headerShown: false, drawerLabel: () => null}}
        component={StudentScreen}
        initialParams={{student, clickCount}}
      />
      <Drawer.Screen
        name="Profile"
        options={{headerShown: false, drawerLabel: () => null}}
        component={ProfileScreen}
        initialParams={{student}}
      />
      <Drawer.Screen
        name="Help"
        options={{headerShown: false, drawerLabel: () => null}}
        component={HelpSCreen}
        initialParams={{student}}
      />
    </Drawer.Navigator>
  );
};
