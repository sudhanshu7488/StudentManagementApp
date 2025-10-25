import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {
  Alert,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';
import {Calendar} from 'react-native-calendars';
import Images from '../../utils/Image';
import LinearGradient from 'react-native-linear-gradient';
const StudentScreen = ({route, navigation}) => {
  const {student, clickCount} = route.params || {};
  const [showCalender, setshowCalender] = useState(false);
  const [markedDates, setMarkedDates] = useState({});
  const buttonData = [
    {
      title: 'Exam Form',
      icon: require('../../Assets/images/Form.png'),
    },
    {
      title: 'Schedules',
      icon: require('../../Assets/images/Calendar.png'),
    },
    {
      title: 'Fee Payment',
      icon: require('../../Assets/images/payment.png'),
    },
    {
      title: 'Result',
      icon: require('../../Assets/images/Results.png'),
    },
  ];
  useEffect(() => {
    const loadMarkedDates = async () => {
      const loginDatesRaw = await AsyncStorage.getItem('loginDates');
      const loginDates = loginDatesRaw ? JSON.parse(loginDatesRaw) : {};
      const dates = loginDates[student.enrollment] || [];
      const marked = {};
      dates.forEach(date => {
        marked[date] = {
          marked: true,
          dotColor: 'green',
          selected: true,
          selectedColor: 'green',
        };
      });
      setMarkedDates(marked);
    };
    loadMarkedDates();
  }, [student.enrollment]);
  return (
    <SafeAreaView style={styles.container}>
      {Platform.OS === 'ios' && (
        <View
          style={{
            position: 'absolute',
            width: '100%',
            height: 100,
            backgroundColor: '#D9E4F7',
            top: 0,
            left: 0,
          }}
        />
      )}
      {Platform.OS === 'android' && <StatusBar backgroundColor="#D9E4F7" />}
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Text style={styles.drawerIcon}>☰</Text>
        </TouchableOpacity>
        <View style={styles.nameContainer}>
          <Text style={styles.studentName}>
            {student.firstName} {student.lastName}
          </Text>
          <Text style={styles.studentEnroll}>{student.enrollment}</Text>
        </View>
        {student.selectedImage && (
          <Image source={{uri: student.selectedImage}} style={styles.image} />
        )}
      </View>
      {/* Attendance Section */}
      <LinearGradient
        colors={['#DD94EE', '#A7D8F9', '#A19FF0']}
        start={{x: 0, y: 0.5}}
        end={{x: 1, y: 0.5}}
        style={styles.attendanceContainer}>
        <View style={styles.attendanceRow}>
          <TouchableOpacity onPress={() => setshowCalender(prev => !prev)}>
            <Text style={styles.attendanceText}>Attendance: {clickCount}</Text>
          </TouchableOpacity>
        </View>
        {showCalender && (
          <Calendar
            markedDates={markedDates}
            markingType={'custom'}
            style={styles.calendar}
          />
        )}
      </LinearGradient>
      {/* Action Buttons */}
      <FlatList
        data={buttonData}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{paddingBottom: 100}}
        renderItem={({item}) => (
          <TouchableOpacity
            onPress={() => {
              switch (item.title) {
                case 'Exam Form':
                  navigation.navigate('Examform', {student});
                  break;
                case 'Schedules':
                  navigation.navigate('Schedulestudent');
                  break;
                case 'Fee Payment':
                  navigation.navigate('Fee', {student});
                  break;
                case 'Result':
                  navigation.navigate('Resultstudent');
                  break;
              }
            }}>
            <LinearGradient
              colors={['#DD94EE', '#A7D8F9', '#A19FF0']}
              start={{x: 0, y: 0.5}}
              end={{x: 1, y: 0.5}}
              style={styles.noticeButton}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text style={styles.buttonText}>{item.title}</Text>
                <Image source={item.icon} style={styles.buttonIcon} />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}
      />
      {/* Chat Button */}
      <TouchableOpacity
        style={styles.chatButton}
        onPress={() =>
          navigation.navigate('Chat', {
            userRole: 'student',
            userId: 'stu123',
            recieverId: 'admin01',
            senderName: `${student.firstName}`,
          })
        }>
        <Image source={Images.chat} style={styles.chatIcon} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};
export default StudentScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9E4F7',
  },
  header: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  drawerIcon: {
    fontSize: 36,
    color: 'black',
    fontWeight: 'bold',
  },
  nameContainer: {
    flex: 1,
    alignItems: 'center',
    marginLeft: 10,
  },
  studentName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
  },
  studentEnroll: {
    fontSize: 16,
    color: '#555',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  attendanceContainer: {
    alignItems: 'center',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },
  attendanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attendanceText: {
    fontSize: 24,
    color: 'black',
    fontWeight: '600',
  },
  attendanceIcon: {
    marginLeft: 20,
    width: 30,
    height: 30,
  },
  calendar: {
    marginTop: 15,
    borderRadius: 10,
    overflow: 'hidden',
  },
  noticeButton: {
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: '600',
    color: 'black',
  },
  buttonIcon: {
    marginLeft: 20,
    width: 30,
    height: 30,
  },
  chatButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  chatIcon: {
    marginBottom: 50,
    width: 60,
    height: 60,
  },
});
