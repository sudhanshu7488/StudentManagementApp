import React, {useEffect, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Platform,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FormButton from '../../component/FormButton';
import Images from '../../utils/Image';
const HelpScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [student, setStudent] = useState(route.params?.student || null);
  useEffect(() => {
    const loadStudent = async () => {
      if (!student) {
        const storedStudents = await AsyncStorage.getItem('students');
        const students = storedStudents ? JSON.parse(storedStudents) : [];
        if (students.length > 0) setStudent(students[0]);
      }
    };
    loadStudent();
  }, []);
  if (!student) return <Text>Loading...</Text>;
  const handleSubmit = () => {
    setTimeout(() => {
      console.log('Submitted Help:', {
        name: `${student.firstName} ${student.lastName}`,
        course: student.course,
      });
      alert('Help request submitted!');
    }, 1000);
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#D9E4F7'}}>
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
      <View style={{flexDirection: 'row', marginHorizontal: 20}}>
        <TouchableOpacity onPress={() => navigation.navigate('Studenthome')}>
          <Image
            style={{width: 28, height: 28, marginTop: 30}}
            source={Images.back}
          />
        </TouchableOpacity>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            marginRight: 36,
            marginTop: 20,
          }}>
          <Text style={{fontSize: 28, color: 'black'}}>Student Help</Text>
        </View>
      </View>
      <View style={{marginTop: 20}}>
        <Text style={styles.label}>Name:</Text>
        <TextInput
          style={styles.input}
          editable={false}
          selectTextOnFocus={false}
          value={`${student.firstName || ''} ${student.lastName || ''}`}
        />
        <Text style={[styles.label, {marginTop: 10}]}>Course:</Text>
        <TextInput style={styles.input} value={student.course || ''} />
        <Text style={[styles.label, {marginTop: 10}]}>Help Required:</Text>
        <TextInput
          style={styles.textarea}
          multiline={true}
          numberOfLines={5}
          placeholder="Describe the help required"
        />
        <View style={{alignItems: 'center'}}>
          <FormButton buttonTitle="Submit" onClick={handleSubmit} />
        </View>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  label: {
    fontSize: 20,
    fontWeight: '500',
    textAlign: 'left',
    marginLeft: 20,
    color: 'black',
  },
  input: {
    marginTop: 10,
    width: '90%',
    height: 40,
    borderColor: '#ccc',
    borderRadius: 10,
    borderWidth: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    marginHorizontal: 20,
    color: 'black',
  },
  textarea: {
    marginTop: 10,
    width: '90%',
    height: 80,
    borderColor: '#ccc',
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 20,
    color: 'black',
  },
});
export default HelpScreen;
