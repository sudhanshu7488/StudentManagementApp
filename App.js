import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import EnrollmentHome from './src/screens/enrollmentHome';
import HomeScreen from './src/screens/homeScreen';
import LoginScreen from './src/screens/loginScreen';
import SignupScreen from './src/screens/signupScreen';
import SplashScreen from './src/screens/splashScreen';
import EditStudentScreen from './src/screens/editStudent';
import StudentScreen from './src/screens/studentSCreen';
import {DrawerTab} from './src/navigation/drwerTab';
import ChatScreen from './src/screens/chatScreen';
import ClassSchedule from './src/screens/scheduleAdminScreen';
import StudentSchedule from './src/screens/scheduleStudent';
import ExamForm from './src/screens/examForm';
import UploadResultScreen from './src/screens/resultAdmin';
import StudentResultScreen from './src/screens/rseultStudent';
import FeeScreen from './src/screens/feeScreen';
import AttendanceScreen from './src/screens/attendanceScreen';
const Stack = createStackNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Student" component={EnrollmentHome} />
        <Stack.Screen name="Studenthome" component={StudentScreen} />
        <Stack.Screen name="EditStudent" component={EditStudentScreen} />
        <Stack.Screen name="Drawer" component={DrawerTab} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="Scheduleadmin" component={ClassSchedule} />
        <Stack.Screen name="Schedulestudent" component={StudentSchedule} />
        <Stack.Screen name="Resultadmin" component={UploadResultScreen} />
        <Stack.Screen name="Resultstudent" component={StudentResultScreen} />
        <Stack.Screen name="Examform" component={ExamForm} />
        <Stack.Screen name="Fee" component={FeeScreen} />
        <Stack.Screen name="Attendance" component={AttendanceScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default App;
