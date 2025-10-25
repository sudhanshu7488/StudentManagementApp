import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  Text,
  FlatList,
  StyleSheet,
  View,
  Platform,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const AdminAttendanceScreen = () => {
  const [dateAttendanceList, setDateAttendanceList] = useState([]);
  const [expandedDates, setExpandedDates] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const studentData = await AsyncStorage.getItem('students');
      const attendanceData = await AsyncStorage.getItem('loginDates');
      const students = studentData ? JSON.parse(studentData) : [];
      const loginDates = attendanceData ? JSON.parse(attendanceData) : {};
      const enrollmentToName = {};
      students.forEach(student => {
        if (student.enrollment) {
          enrollmentToName[
            student.enrollment
          ] = `${student.firstName} ${student.lastName}`;
        }
      });
      const attendanceByDate = {};
      for (const [enrollment, dates] of Object.entries(loginDates)) {
        if (!enrollmentToName[enrollment]) continue;
        dates.forEach(date => {
          if (!attendanceByDate[date]) {
            attendanceByDate[date] = [];
          }
          attendanceByDate[date].push({
            enrollment,
            name: enrollmentToName[enrollment],
          });
        });
      }
      const attendanceArray = Object.keys(attendanceByDate)
        .sort((a, b) => new Date(b) - new Date(a))
        .map(date => ({
          date,
          students: attendanceByDate[date],
        }));
      setDateAttendanceList(attendanceArray);
    };
    fetchData();
  }, []);
  const toggleDateSection = date => {
    setExpandedDates(prev =>
      prev.includes(date) ? prev.filter(d => d !== date) : [...prev, date],
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      {Platform.OS === 'android' && <StatusBar backgroundColor="#D9E4F7" />}
      <Text style={styles.title}>Attendance Record</Text>
      <FlatList
        data={dateAttendanceList}
        keyExtractor={item => item.date}
        renderItem={({item}) => {
          const isExpanded = expandedDates.includes(item.date);
          return (
            <View style={styles.dateSection}>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text style={styles.dateTitle}>
                  {new Date(item.date).toLocaleDateString('en-GB', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Text>
                <TouchableOpacity onPress={() => toggleDateSection(item.date)}>
                  <Text style={styles.toggleText}>
                    {isExpanded ? 'Hide' : 'Show'} Student List
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={{color: '#555', marginBottom: 8}}>
                Total Present: {item.students.length}
              </Text>
              {isExpanded && (
                <View style={styles.studentCard}>
                  <View style={styles.headerRow}>
                    <Text style={[styles.name, {fontWeight: 'bold'}]}>
                      Name
                    </Text>
                    <Text style={[styles.enrollment, {fontWeight: 'bold'}]}>
                      Enrollment
                    </Text>
                  </View>
                  {item.students.map((student, index) => (
                    <View
                      key={`${item.date}_${student.enrollment}_${index}`}
                      style={styles.studentRow}>
                      <Text style={styles.name}>{student.name}</Text>
                      <Text style={styles.enrollment}>
                        {student.enrollment}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        }}
        contentContainerStyle={{paddingBottom: 100}}
        ListEmptyComponent={
          <Text style={{textAlign: 'center', marginTop: 30}}>
            No attendance records found.
          </Text>
        }
      />
    </SafeAreaView>
  );
};
export default AdminAttendanceScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9E4F7',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 30,
    textAlign: 'center',
    color: 'black',
  },
  dateSection: {
    marginBottom: 20,
    backgroundColor: '#E3ECF7',
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  dateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#2e64e5',
  },
  studentCard: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 8,
    marginTop: 10,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  enrollment: {
    color: '#555',
    fontSize: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
  },
  studentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  toggleText: {
    color: '#2e64e5',
    fontWeight: '600',
    textAlign: 'right',
    marginTop: 5,
  },
});
