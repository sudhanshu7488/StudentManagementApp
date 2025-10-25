import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import React, {useCallback, useEffect, useState} from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  StatusBar,
  TextInput,
} from 'react-native';
import {deleteStudentFromDB, getAllStudents} from '../../utils/database';
import Images from '../../utils/Image';
const EnrollmentHome = () => {
  const [students, setStudents] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);
  const [searchquery, setSearchquery] = useState('');
  const navigation = useNavigation();
  useEffect(() => {
    loadStudents();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadStudents();
    }, []),
  );

  const loadStudents = async () => {
    try {
      const data = await AsyncStorage.getItem('students');
      if (data) {
        const parsed = JSON.parse(data);
        const sanitized = parsed.filter(s => s && s.id);
        const studentsWithPaymentStatus = await Promise.all(
          sanitized.map(async student => {
            const paymentKey = `paymentStatus_${student.enrollment}`;
            const paymentData = await AsyncStorage.getItem(paymentKey);
            return {
              ...student,
              paymentStatus: paymentData
                ? JSON.parse(paymentData).status
                : 'Not Paid',
            };
          }),
        );
        setStudents(studentsWithPaymentStatus);
      }
    } catch (err) {
      console.log('Failed to load students:', err);
    }
  };
  const saveStudents = async updatedStudents => {
    try {
      await AsyncStorage.setItem('students', JSON.stringify(updatedStudents));
    } catch (err) {
      console.log('Error saving students:', err);
    }
  };
  const openEditModal = student => {
    navigation.navigate('EditStudent', {
      student,
      onSave: updated => {
        const updatedStudents = students.map(s =>
          s.id === student.id ? updated : s,
        );
        setStudents(updatedStudents);
        saveStudents(updatedStudents);
      },
    });
  };
  const handleDelete = async studentId => {
    await deleteStudentFromDB(studentId);
    const updatedStudents = students.filter(
      student => student.id !== studentId,
    );
    setStudents(updatedStudents);
    saveStudents(updatedStudents);
  };
  const showMoreItems = () => {
    setVisibleCount(students.length);
  };
  const filteredStudents = students.filter(
    student =>
      `${student.firstName} ${student.lastName}`
        .toLowerCase()
        .includes(searchquery.toLowerCase()) ||
      student.enrollment.toLowerCase().includes(searchquery.toLowerCase()),
  );
  const renderStudentItem = ({item}) => (
    <View style={styles.studentContainer}>
      <View style={styles.infoContainer}>
        <View style={{flexDirection: 'row'}}>
          {item.selectedImage && (
            <Image source={{uri: item.selectedImage}} style={styles.avatar} />
          )}
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.nameText}>
              {item.firstName} {item.lastName},
            </Text>
            <Text style={styles.genderText}>{item.gender}</Text>
          </View>
        </View>
        <Text style={styles.enrollmentText}>{item.enrollment}</Text>
        <Text
          style={[
            styles.enrollmentText,
            {color: item.paymentStatus === 'Paid' ? 'green' : 'red'},
          ]}>
          Fee Payment Status: {item.paymentStatus}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => openEditModal(item)}
        style={styles.button}>
        <Text style={styles.buttonText}>Edit</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleDelete(item.id)}
        style={styles.button}>
        <Text style={[styles.buttonText, {color: 'red'}]}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
  return (
    <SafeAreaView style={styles.container}>
      {Platform.OS === 'ios' && (
        <View
          style={{
            position: 'absolute',
            width: '100%',
            height: 10,
            backgroundColor: '#D9E4F7',
            top: 0,
            left: 0,
          }}
        />
      )}
      {Platform.OS === 'android' && <StatusBar backgroundColor="#D9E4F7" />}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Image style={styles.backIcon} source={Images.back} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Student's List</Text>
      </View>
      <TextInput
        style={styles.searchInput}
        placeholder="Search Student by name or enrollment"
        value={searchquery}
        onChangeText={setSearchquery}
        placeholderTextColor="#888"
      />

      <FlatList
        data={filteredStudents.slice(0, visibleCount)}
        keyExtractor={item => item.id.toString()}
        renderItem={renderStudentItem}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Signup')}
              style={styles.addButton}>
              <Text style={styles.addButtonText}>Add Student</Text>
            </TouchableOpacity>
          </View>
        }
        ListFooterComponent={
          <>
            {visibleCount < students.length && (
              <TouchableOpacity onPress={showMoreItems}>
                <Text style={styles.showMoreText}>Show More</Text>
              </TouchableOpacity>
            )}
          </>
        }
        contentContainerStyle={{paddingBottom: 100}}
      />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9E4F7',
  },
  headerContainer: {
    position: 'relative',
    height: 60,
    justifyContent: 'center',
    marginBottom: 5,
  },
  backButton: {
    position: 'absolute',
    top: 30,
    left: 20,
    zIndex: 10,
  },
  backIcon: {
    width: 30,
    height: 30,
  },
  headerText: {
    textAlign: 'center',
    fontSize: 24,
    marginTop: 20,
    color: 'black',
  },
  searchInput: {
    height: 40,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    color: '#000',
  },
  studentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3,
  },
  infoContainer: {
    flex: 1,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 10,
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  genderText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#000000',
    marginLeft: 4,
  },
  enrollmentText: {
    marginLeft: 40,
    color: '#666',
  },
  button: {
    marginLeft: 10,
    marginTop: 20,
  },
  buttonText: {
    color: '#2e64e5',
    fontWeight: 'bold',
  },
  showMoreText: {
    color: '#2e64e5',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  addButton: {
    backgroundColor: '#2e64e5',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
});
export default EnrollmentHome;
