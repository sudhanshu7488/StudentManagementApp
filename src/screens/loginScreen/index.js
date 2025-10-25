import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useState} from 'react';
import {
  Alert,
  Image,
  Modal,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FormButton from '../../component/FormButton';
import FormInput from '../../component/FormInput';
import Images from '../../utils/Image';
const LoginScreen = ({navigation}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [inputData, setInputData] = useState('');
  const [isInputError, setIsInputError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [studentlogin, setStudentlogin] = useState(false);
  const [count, setCount] = useState(0);
  const handleSignIn = async () => {
    const numericText = inputData.replace(/[^0-9]/g, ''); // allow only numbers
    if (!studentlogin) {
      if (numericText.trim().length == 0) {
        setIsInputError(true);
        setErrorMessage('Please enter phone no.');
      } else if (
        numericText.trim().length < 10 ||
        numericText != '7488240521'
      ) {
        setIsInputError(true);
        setErrorMessage('Invalid phone no.');
      } else {
        setIsInputError(false);
        setErrorMessage('');
        setModalVisible(true);
      }
    } else {
      if (numericText.trim().length == 0) {
        setIsInputError(true);
        setErrorMessage('Please enter enrollment no.');
      } else if (numericText.trim().length < 2) {
        setIsInputError(true);
        setErrorMessage('Invalid enrollment no.');
      } else {
        setIsInputError(false);
        setErrorMessage('');
        handleStudentLogin();
      }
    }
  };
  const handlelist = () => {
    setInputData('');
    navigation.navigate('Student');
    setModalVisible(false);
  };
  const handleadd = () => {
    setInputData('');
    navigation.navigate('Signup');
    setModalVisible(false);
  };
  const handlechat = () => {
    navigation.navigate('Chat', {
      userRole: 'admin',
      userId: 'admin01',
      recieverId: 'stu123',
    });
    setModalVisible(false);
  };
  const handleStudentLogin = async () => {
    try {
      const storedStudents = await AsyncStorage.getItem('students');
      const students = storedStudents ? JSON.parse(storedStudents) : [];
      const foundStudent = students.find(
        student => student.enrollment === inputData,
      );
      if (foundStudent) {
        const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
        const clickCountsRaw = await AsyncStorage.getItem('clickCounts');
        const clickCounts = clickCountsRaw ? JSON.parse(clickCountsRaw) : {};
        const lastLoginDatesRaw = await AsyncStorage.getItem('lastLoginDates');
        const lastLoginDates = lastLoginDatesRaw
          ? JSON.parse(lastLoginDatesRaw)
          : {};
        const loginDatesRaw = await AsyncStorage.getItem('loginDates');
        const loginDates = loginDatesRaw ? JSON.parse(loginDatesRaw) : {};
        const lastLoginDate = lastLoginDates[foundStudent.enrollment];
        let newCount = clickCounts[foundStudent.enrollment] || 0;
        // Update count if logging in for the first time today
        if (lastLoginDate !== today) {
          newCount += 1;
          clickCounts[foundStudent.enrollment] = newCount;
          lastLoginDates[foundStudent.enrollment] = today;
          // Update loginDates (used for calendar)
          if (!loginDates[foundStudent.enrollment]) {
            loginDates[foundStudent.enrollment] = [];
          }
          loginDates[foundStudent.enrollment].push(today);
          await AsyncStorage.setItem(
            'clickCounts',
            JSON.stringify(clickCounts),
          );
          await AsyncStorage.setItem(
            'lastLoginDates',
            JSON.stringify(lastLoginDates),
          );
          await AsyncStorage.setItem('loginDates', JSON.stringify(loginDates));
        }
        await AsyncStorage.setItem('studentInfo', JSON.stringify(foundStudent));
        await AsyncStorage.setItem('isLoggedIn', 'true');
        setInputData('');
        setCount(newCount);
        navigation.navigate('Drawer', {
          student: foundStudent,
          clickCount: newCount,
        });
      } else {
        Alert.alert('Login Failed', 'Student not found. Please sign up.');
      }
    } catch (e) {
      console.error('Login error:', e);
    }
  };
  return (
    <SafeAreaView style={[styles.safeArea]}>
      {Platform.OS === 'ios' && (
        <View
          style={{
            position: 'absolute',
            width: '100%',
            height: 100,
            backgroundColor: '#000545',
            top: 0,
            left: 0,
          }}
        />
      )}
      {Platform.OS === 'android' && <StatusBar backgroundColor="#000545" />}
      <View style={{flex: 1, backgroundColor: '#000545'}}>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            width: '90%',
            alignSelf: 'center',
          }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#FFB300',
              alignSelf: 'center',
              marginTop: 30,
              // marginBottom: 80,
            }}>
            {!studentlogin ? 'Admin Login' : 'Student Login'}
          </Text>
          <FormInput
            labelvalue={inputData}
            styleProps={{
              marginTop: 50,
              height: 45,
              paddingHorizontal: 8,
              borderRadius: 10,
            }}
            viewprops={{
              height: 20,
            }}
            imageStyle={{
              height: 20,
              width: 20,
            }}
            keyboardType="number-pad"
            onChangeText={text => {
              setInputData(text.trim());
            }}
            maxlength={10}
            placeholderText={!studentlogin ? 'Phone No.' : 'Enrollment Number'}
            iconType={!studentlogin ? Images.phoneicon : Images.number}
          />
          {isInputError && <Text style={styles.errorText}>{errorMessage}</Text>}
          <FormButton
            buttonTitle="Sign In"
            buttonprops={{width: '100%'}}
            onClick={() => handleSignIn()}
          />
          <View style={{flexDirection: 'row', justifyContent: 'center'}}>
            <Text style={{color: 'white', marginTop: 12, fontSize: 16}}>
              {studentlogin ? 'Are you admin? ' : 'Are you a Student? '}
            </Text>
            <TouchableOpacity
              onPress={() => {
                setIsInputError(false);
                setErrorMessage('');
                setInputData('');
                if (studentlogin) {
                  setStudentlogin(false);
                } else {
                  setStudentlogin(true);
                }
              }}>
              <Text style={{color: '#FFB300', fontSize: 18, marginTop: 10}}>
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Image
                  style={{width: 20, height: 20, alignSelf: 'flex-end'}}
                  source={Images.cancelbutton}
                />
              </TouchableOpacity>
              <FormButton
                buttonTitle={'Student List'}
                imageSource={Images.studentlist}
                onClick={handlelist}
              />
              <FormButton
                buttonTitle={'Add Student'}
                imageSource={Images.signupicon}
                onClick={handleadd}
              />
              <FormButton
                buttonTitle={'Messages'}
                imageSource={Images.message}
                onClick={handlechat}
              />
              <FormButton
                buttonTitle={'Update Schedule'}
                imageSource={require('../../Assets/images/Calendar.png')}
                onClick={() => [
                  navigation.navigate('Scheduleadmin'),
                  setModalVisible(false),
                ]}
              />
              <FormButton
                buttonTitle={'Upload Result'}
                imageSource={require('../../Assets/images/Results.png')}
                onClick={() => [
                  navigation.navigate('Resultadmin'),
                  setModalVisible(false),
                ]}
              />
              <FormButton
                buttonTitle={'Attendance Record'}
                imageSource={require('../../Assets/images/attendance.png')}
                onClick={() => [
                  navigation.navigate('Attendance'),
                  setModalVisible(false),
                ]}
              />
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};
export default LoginScreen;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    resizeMode: 'cover',
    marginBottom: 20,
  },
  navButtonText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#2e64e5',
    fontFamily: 'Lato-Regular',
  },
  signupContainer: {
    flexDirection: 'row',
    marginVertical: 30,
  },
  errorText: {
    color: 'red',
    alignSelf: 'flex-start',
    fontSize: 16,
    marginLeft: 20,
    marginBottom: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
  },
});
