import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Alert,
  Modal,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import Dropdown from '../../component/Dropdown';
import FormButton from '../../component/FormButton';
const semesters = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
];
const semesterSubjects = {
  'Semester 1': ['Mathematics', 'Physics', 'Chemistry'],
  'Semester 2': ['Mathematics', 'Biology', 'History'],
  'Semester 3': ['English', 'Computer Science', 'Art'],
  'Semester 4': ['Mathematics', 'English', 'Physical Education'],
  'Semester 5': ['Computer Science', 'Physics'],
  'Semester 6': ['History', 'Art'],
  'Semester 7': ['Physics', 'Biology'],
  'Semester 8': ['Project', 'Seminar', 'Electives'],
};
const examtypes = ['Regular', 'Reappear'];
const ExamForm = ({route}) => {
  const {student} = route.params || {};
  const [subject, setSubject] = useState(semesterSubjects[semesters[0]][0]);
  const [semester, setSemester] = useState(semesters[0]);
  const [examtype, setExamtype] = useState(examtypes[0]);
  const [selctedSubjects, setSelectedsubjects] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [subjectOptions, setSubjectOptions] = useState(
    semesterSubjects[semesters[0]],
  );
  const onSemesterChange = newSemester => {
    setSemester(newSemester);
    const updatedSubjects = semesterSubjects[newSemester] || [];
    setSubjectOptions(updatedSubjects);
    setSubject(updatedSubjects[0] || '');
    setSelectedsubjects([]);
  };
  const handleRemoveSubject = subjectToRemove => {
    setSelectedsubjects(prevSubjects =>
      prevSubjects.filter(item => item !== subjectToRemove),
    );
  };
  const handleSubmission = () => {
    setSelectedsubjects(prevSubjects => {
      if (!prevSubjects.includes(subject)) {
        const updatedSubjects = [...prevSubjects, subject];
        setModalVisible(true);
        return updatedSubjects;
      } else {
        Alert.alert('Subject already added');
        return prevSubjects;
      }
    });
  };
  const handleConfirmSubmission = () => {
    if (selctedSubjects.length === 0) {
      Alert.alert('No subjects selected');
      return;
    }
    Alert.alert('Form Submitted');
    setSelectedsubjects([]);
    setModalVisible(false);
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Examination Form</Text>
      <View style={{marginHorizontal: 10}}>
        <Text style={styles.label}>Name</Text>
        <View style={styles.student}>
          <Text style={styles.studentText}>
            {student.firstName} {student.lastName}
          </Text>
        </View>
        <Text style={styles.label}>Enrollment No.</Text>
        <View style={styles.student}>
          <Text style={styles.studentText}>{student.enrollment}</Text>
        </View>
        <Text style={styles.label}>Exam Type</Text>
        <Dropdown value={examtype} options={examtypes} onSelect={setExamtype} />
        <Text style={styles.label}>Select Semester</Text>
        <Dropdown
          value={semester}
          options={semesters}
          onSelect={onSemesterChange}
        />
        <Text style={styles.label}>Subjects</Text>
        <Dropdown
          value={subject}
          options={subjectOptions}
          onSelect={setSubject}
        />
        <FormButton buttonTitle="Submit Form" onClick={handleSubmission} />
      </View>
      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Form Details</Text>
            <Text style={styles.modalText}>
              Name: {student.firstName} {student.lastName}
            </Text>
            <Text style={styles.modalText}>
              Enrollment No: {student.enrollment}
            </Text>
            <Text style={styles.modalText}>Exam Type: {examtype}</Text>
            <Text style={styles.modalText}>Subjects to be examined:</Text>
            <FlatList
              data={selctedSubjects}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item}) => (
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text style={styles.subjectItem}>• {item}</Text>
                  <TouchableOpacity onPress={() => handleRemoveSubject(item)}>
                    <Image
                      style={{width: 20, height: 20, marginLeft: 10}}
                      source={require('../../Assets/images/close.png')}
                    />
                  </TouchableOpacity>
                </View>
              )}
            />
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <TouchableOpacity
                onPress={handleConfirmSubmission}
                style={styles.submission}>
                <Text style={{color: 'white', fontWeight: '600'}}>
                  Confirm Submission
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}>
                <Text style={styles.closeButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
export default ExamForm;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 20,
    backgroundColor: '#D9E4F7',
  },
  title: {
    fontSize: 36,
    textAlign: 'center',
    color: 'black',
    fontWeight: '600',
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#34495E',
    marginTop: 10,
    marginBottom: 10,
  },
  student: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 6,
    backgroundColor: 'white',
  },
  studentText: {
    fontSize: 16,
    color: 'black',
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
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10,
    color: '#000',
  },
  modalText: {
    fontSize: 16,
    marginVertical: 4,
    color: '#333',
  },
  subjectItem: {
    fontSize: 16,
    marginLeft: 10,
    color: '#000',
  },
  submission: {
    marginTop: 20,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#2e64e5',
  },
  closeButton: {
    marginTop: 20,
    alignSelf: 'flex-end',
    backgroundColor: '#FF6347',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginRight: 80,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});
