import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {TouchableOpacity} from 'react-native-gesture-handler';
const STORAGE_KEY = '@class_schedule';
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const times = [
  '9:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '1:00 - 2:00',
  '2:00 - 3:00',
];
const compareScheduleItems = (a, b) => {
  const dayOrder = days.indexOf(a.day) - days.indexOf(b.day);
  if (dayOrder !== 0) return dayOrder;
  return times.indexOf(a.time) - times.indexOf(b.time);
};
const ViewSchedule = () => {
  const [schedule, setSchedule] = useState([]);
  useEffect(() => {
    const loadSchedule = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          const sorted = parsed.sort(compareScheduleItems);
          setSchedule(sorted);
        }
      } catch (err) {
        console.error('Error loading schedule:', err);
      }
    };
    loadSchedule();
  }, []);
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
      <Text style={styles.title}>Class Schedule</Text>
      <View style={styles.headerRow}>
        <Text style={[styles.cellDay, styles.headerText]}>Day</Text>
        <Text style={[styles.cellTime, styles.headerText]}>Time</Text>
        <Text style={[styles.cellSubject, styles.headerText]}>Subject</Text>
      </View>
      <FlatList
        data={schedule}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.row}>
            <Text style={styles.cellDay}>{item.day}</Text>
            <Text style={styles.cellTime}>{item.time}</Text>
            <Text style={styles.cellSubject}>{item.subject}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};
export default ViewSchedule;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#D9E4F7',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    marginTop: 20,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#1F2937',
    paddingBottom: 8,
    marginBottom: 8,
    marginHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: 10,
    paddingVertical: 12,
  },
  cellDay: {
    flex: 2,
    color: 'black',
    fontWeight: '600',
  },
  cellTime: {
    flex: 2,
    color: 'black',
  },
  cellSubject: {
    flex: 3,
    color: 'black',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#1F2937',
  },
});
