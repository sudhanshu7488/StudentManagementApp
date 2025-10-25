import AsyncStorage from '@react-native-async-storage/async-storage';
import {ref, update} from '@react-native-firebase/database';
import React, {useState} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  StatusBar,
} from 'react-native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {db} from '../../utils/config';
import {insertStudent} from '../../utils/database';
import FormButton from '../../component/FormButton';
import FormInput from '../../component/FormInput';
import Images from '../../utils/Image';
const SignupScreen = props => {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [gender, setGender] = useState('');
  const [enrollmentno, setEnrollmentno] = useState('');
  const [course, setCourse] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [errors, setErrors] = useState({});
  const handleSignup = async () => {
    const newErrors = {};
    if (!firstname.trim()) newErrors.firstname = 'Please enter First Name';
    if (!lastname.trim()) newErrors.lastname = 'Please enter Last Name';
    if (!gender.trim()) newErrors.gender = 'Please enter Gender';
    else if (!['Male', 'Female', 'Other'].includes(gender))
      newErrors.gender = 'Please enter Correct Gender';
    if (!enrollmentno.trim())
      newErrors.enrollmentno = 'Please enter Enrollment No.';
    if (!course.trim()) newErrors.course = 'Please enter Course';
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    const student = {
      id: Date.now().toString(),
      firstName: firstname,
      lastName: lastname,
      enrollment: enrollmentno,
      course: course,
      gender: gender,
      selectedImage: selectedImage,
    };
    try {
      let storedStudents = await AsyncStorage.getItem('students');
      storedStudents = storedStudents ? JSON.parse(storedStudents) : [];
      storedStudents.push(student);
      await AsyncStorage.setItem('students', JSON.stringify(storedStudents));
    } catch (err) {
      console.log('Error saving student:', err);
    }
    await insertStudent(enrollmentno, firstname);
    update(ref(db, 'users/' + enrollmentno), {
      username: firstname,
      enrollmentno: enrollmentno,
    })
      .then(() => {
        alert('data updated');
      })
      .catch(error => {
        alert(error);
      });
    props.navigation.navigate('Student');
  };
  const captureImage = async () => {
    const result = await launchCamera({
      mediaType: 'photo',
      quality: 0.7,
      includeBase64: true,
    });
    if (result.assets && result.assets.length > 0) {
      const base64 = result.assets[0].base64;
      const base64Image = `data:image/jpeg;base64,${base64}`;
      setSelectedImage(base64Image);
      try {
        await AsyncStorage.setItem('@selectedImageBase64', base64);
      } catch (e) {
        console.error('Error saving image URI:', e);
      }
    }
  };
  const pickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.7,
      includeBase64: true,
    });
    if (result.assets && result.assets.length > 0) {
      const base64 = result.assets[0].base64;
      const base64Image = `data:image/jpeg;base64,${base64}`;
      setSelectedImage(base64Image);
      try {
        await AsyncStorage.setItem('@selectedImageBase64', base64);
      } catch (e) {
        console.error('Error saving image URI:', e);
      }
    }
  };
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
      <ScrollView>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: 20,
          }}>
          <TouchableOpacity onPress={() => props.navigation.navigate('Login')}>
            <Image
              style={{
                width: 30,
                height: 30,
                top: 20,
                position: 'absolute',
                right: 5,
              }}
              source={Images.back}
            />
          </TouchableOpacity>
          <Text style={styles.text}>Enroll New Student</Text>
        </View>

        <FormInput
          styleProps={styles.input}
          viewprops={{height: 25}}
          labelvalue={firstname}
          onChangeText={text => {
            setFirstname(text);
            if (text.trim()) setErrors(prev => ({...prev, firstname: null}));
          }}
          placeholderText="First Name"
          iconType={Images.usericon}
        />
        {errors.firstname && (
          <Text style={styles.errorText}>{errors.firstname}</Text>
        )}
        <FormInput
          styleProps={styles.input}
          viewprops={{height: 25}}
          labelvalue={lastname}
          onChangeText={text => {
            setLastname(text);
            if (text.trim()) setErrors(prev => ({...prev, lastname: null}));
          }}
          placeholderText="Last Name"
          iconType={Images.usericon}
        />
        {errors.lastname && (
          <Text style={styles.errorText}>{errors.lastname}</Text>
        )}
        <FormInput
          labelvalue={gender}
          viewprops={{height: 25}}
          styleProps={styles.input}
          onChangeText={text => {
            setGender(text);
            if (text.trim()) setErrors(prev => ({...prev, gender: null}));
          }}
          placeholderText="Gender"
          iconType={Images.gendericon}
        />
        {errors.gender && <Text style={styles.errorText}>{errors.gender}</Text>}
        <FormInput
          styleProps={styles.input}
          viewprops={{height: 25}}
          labelvalue={enrollmentno}
          onChangeText={text => {
            setEnrollmentno(text);
            if (text.trim()) setErrors(prev => ({...prev, enrollmentno: null}));
          }}
          maxlength={10}
          keyboardType="number-pad"
          placeholderText="Enrollment No."
          iconType={Images.number}
        />
        {errors.enrollmentno && (
          <Text style={styles.errorText}>{errors.enrollmentno}</Text>
        )}
        <FormInput
          styleProps={styles.input}
          viewprops={{height: 25}}
          labelvalue={course}
          onChangeText={text => {
            setCourse(text);
            if (text.trim()) setErrors(prev => ({...prev, course: null}));
          }}
          placeholderText="Enter Course"
          iconType={Images.course}
        />
        {errors.course && <Text style={styles.errorText}>{errors.course}</Text>}
        <View style={styles.imagePickerContainer}>
          <Image source={Images.loginicon} style={{width: 20, height: 20}} />
          <View style={styles.divider} />
          <Text style={{color: '#666', fontSize: 16, flex: 1}}>Photo</Text>
          <TouchableOpacity onPress={captureImage}>
            <Image source={Images.cameraicon} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={pickImage}>
            <Image source={Images.galleryicon} style={styles.icon} />
          </TouchableOpacity>
        </View>
        {selectedImage && (
          <Image
            source={{uri: selectedImage}}
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              alignSelf: 'center',
              marginVertical: 20,
            }}
          />
        )}
        <FormButton
          buttonprops={{width: '90%', alignSelf: 'center', borderRadius: 25}}
          buttonTitle="Add Studnet"
          onClick={handleSignup}
        />
        <View style={{flexDirection: 'row', justifyContent: 'center'}}>
          <Text style={{marginTop: 5}}>Have an account? </Text>
          <TouchableOpacity onPress={() => props.navigation.navigate('Login')}>
            <Text style={styles.navButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default SignupScreen;
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#D9E4F7'},
  text: {
    marginTop: 25,
    fontSize: 18,
    marginBottom: 20,
    marginLeft: 30,
    color: '#051D5F',
  },
  navButtonText: {fontSize: 18, fontWeight: '500', color: '#2e64e5'},
  input: {
    width: '90%',
    alignSelf: 'center',
  },
  errorText: {
    left: 30,
    bottom: 5,
    color: 'red',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  imagePickerContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    width: '90%',
    height: 50,
    borderColor: '#666',
    borderWidth: 0.3,
    borderRadius: 25,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  divider: {
    width: 1,
    height: 25,
    backgroundColor: '#666',
    marginHorizontal: 10,
  },
  icon: {width: 20, height: 20, marginHorizontal: 10},
});
