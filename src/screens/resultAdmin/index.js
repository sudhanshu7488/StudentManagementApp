import React, {useState, useEffect} from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  FlatList,
  Platform,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Dropdown from '../../component/Dropdown';
const subjects = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'English',
  'History',
  'Computer Science',
  'Biology',
  'Physical Education',
  'Art',
];
const UploadResultScreen = () => {
  const [enrollment, setEnrollment] = useState('');
  const [subject, setSubject] = useState(subjects[0]);
  const [marks, setMarks] = useState('');
  const [result, setResult] = useState([]);
  const [isEditmode, setIseditmode] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  useEffect(() => {
    if (enrollment) {
      loadResult(enrollment);
    } else {
      setResult([]);
    }
  }, [enrollment]);
  const loadResult = async enrollmentNo => {
    const stored = await AsyncStorage.getItem('studentResults');
    const parsed = stored ? JSON.parse(stored) : {};
    setResult(parsed[enrollmentNo] || []);
  };
  const handleUpload = async () => {
    if (!enrollment || !marks || !subject) {
      Alert.alert('Error', 'Please enter all fields.');
      return;
    }
    try {
      const studentsRaw = await AsyncStorage.getItem('students');
      const students = studentsRaw ? JSON.parse(studentsRaw) : [];
      const studentExists = students.some(
        student => student.enrollment === enrollment,
      );
      if (!studentExists) {
        Alert.alert('Error', 'Student not found with this enrollment number.');
        return;
      }
      const resultsRaw = await AsyncStorage.getItem('studentResults');
      const results = resultsRaw ? JSON.parse(resultsRaw) : {};
      const existingResults = results[enrollment] || [];
      let updatedResults;
      if (isEditmode) {
        updatedResults = existingResults.map(item =>
          item.subject === editingItemId ? {subject, marks} : item,
        );
        setIseditmode(false);
        setEditingItemId(null);
      } else {
        updatedResults = [
          ...existingResults.filter(item => item.subject !== subject),
          {subject, marks},
        ];
      }
      results[enrollment] = updatedResults;
      await AsyncStorage.setItem('studentResults', JSON.stringify(results));
      setResult(updatedResults);
      setMarks('');
      setSubject(subjects[0]);
      Alert.alert('Success', 'Result saved successfully.');
    } catch (error) {
      console.error('Error saving result:', error);
      Alert.alert('Error', 'Failed to save result.');
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      {Platform.OS === 'android' && <StatusBar backgroundColor="#D9E4F7" />}
      <ScrollView>
        <Text style={styles.title}>Upload Student Result</Text>
        <View style={styles.form}>
          <Text style={styles.label}>Enrollment No.</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Enrollment Number"
            keyboardType="default"
            maxLength={10}
            value={enrollment}
            onChangeText={setEnrollment}
          />
          <Text style={styles.label}>Subject</Text>
          <Dropdown
            label="Subject"
            dropStyle={{width: '100%'}}
            value={subject}
            options={subjects}
            onSelect={setSubject}
          />
          <Text style={styles.label}>Marks</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Marks"
            keyboardType="numeric"
            value={marks}
            onChangeText={setMarks}
          />
          <TouchableOpacity style={styles.button} onPress={handleUpload}>
            <Text style={styles.buttonText}>
              {isEditmode ? 'Edit Result' : 'Upload Result'}
            </Text>
          </TouchableOpacity>
        </View>
        {result.length > 0 && (
          <>
            <Text style={styles.resultHeader}>Result ({enrollment})</Text>
            <View style={styles.headerRow}>
              <Text style={[styles.cellSubject, styles.headerText]}>
                Subject
              </Text>
              <Text style={[styles.cellMarks, styles.headerText]}>
                Marks Obtained
              </Text>
            </View>
            <FlatList
              data={result}
              keyExtractor={item => item.subject}
              renderItem={({item}) => {
                const isEditingThis =
                  isEditmode && editingItemId === item.subject;
                return (
                  <View style={styles.row}>
                    <Text numberOfLines={1} style={styles.cellSubject}>
                      {item.subject}
                    </Text>
                    <Text style={styles.cellMarks}>{item.marks}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        if (isEditingThis) {
                          setIseditmode(false);
                          setEditingItemId(null);
                          setSubject(subjects[0]);
                          setMarks('');
                        } else {
                          setSubject(item.subject);
                          setMarks(item.marks.toString());
                          setIseditmode(true);
                          setEditingItemId(item.subject);
                        }
                      }}>
                      <Image
                        style={{width: 20, height: 20}}
                        source={
                          isEditingThis
                            ? require('../../Assets/images/close.png')
                            : require('../../Assets/images/edit.png')
                        }
                      />
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
export default UploadResultScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9E4F7',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1E3A8A',
    textAlign: 'center',
    marginVertical: 20,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#111827',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultHeader: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginHorizontal: 15,
    marginBottom: 10,
    paddingVertical: 8,
    backgroundColor: '#2e64e5',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginBottom: 6,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cellSubject: {
    flex: 2,
    fontSize: 14,
    color: '#111827',
    textAlign: 'center',
  },
  cellMarks: {
    flex: 2,
    fontSize: 14,
    color: '#111827',
    textAlign: 'center',
  },
  headerText: {
    flex: 2,
    fontWeight: '700',
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
});
