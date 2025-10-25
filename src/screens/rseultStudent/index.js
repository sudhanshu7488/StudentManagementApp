import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  FlatList,
  StatusBar,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const StudentResultScreen = () => {
  const [result, setResult] = useState([]);
  const [enrollment, setEnrollment] = useState(null);
  useEffect(() => {
    const fetchResult = async () => {
      try {
        const studentInfoRaw = await AsyncStorage.getItem('studentInfo');
        const studentInfo = studentInfoRaw ? JSON.parse(studentInfoRaw) : null;
        if (!studentInfo?.enrollment) return;
        const enrollmentNum = studentInfo.enrollment;
        setEnrollment(enrollmentNum);
        const resultsRaw = await AsyncStorage.getItem('studentResults');
        const results = resultsRaw ? JSON.parse(resultsRaw) : {};
        setResult(results[enrollmentNum] || []);
      } catch (error) {
        console.error('Error loading result:', error);
      }
    };
    fetchResult();
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      {Platform.OS === 'android' && <StatusBar backgroundColor="#D9E4F7" />}
      <Text style={styles.title}>Result</Text>
      {result.length > 0 ? (
        <ScrollView>
          <View style={styles.tableHeader}>
            <Text style={[styles.cellSubject, styles.headerText]}>Subject</Text>
            <Text style={[styles.cellMarks, styles.headerText]}>Marks</Text>
          </View>
          <FlatList
            data={result}
            keyExtractor={item => item.subject}
            renderItem={({item}) => (
              <View style={styles.tableRow}>
                <Text
                  style={styles.cellSubject}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {item.subject}
                </Text>
                <Text style={styles.cellMarks}>{item.marks}</Text>
              </View>
            )}
          />
        </ScrollView>
      ) : (
        <Text style={styles.noResult}>No result found.</Text>
      )}
    </SafeAreaView>
  );
};
export default StudentResultScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9E4F7',
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginVertical: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#1F2937',
    paddingVertical: 10,
    marginBottom: 6,
    paddingHorizontal: 8,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  cellSubject: {
    flex: 2,
    fontSize: 16,
    color: 'black',
    paddingRight: 10,
  },
  cellMarks: {
    flex: 1,
    fontSize: 16,
    color: 'black',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1F2937',
  },
  noResult: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#6B7280',
  },
});
