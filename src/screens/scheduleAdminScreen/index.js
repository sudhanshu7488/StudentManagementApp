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
  ScrollView,
} from 'react-native';
import Dropdown from '../../component/Dropdown';
const STORAGE_KEY = '@class_schedule';
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const times = [
  '9:00 - 10:00',
  '10:00 - 11:00',
  '11:00 - 12:00',
  '1:00 - 2:00',
  '2:00 - 3:00',
];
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
const ClassSchedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [day, setDay] = useState(days[0]);
  const [time, setTime] = useState(times[0]);
  const [subject, setSubject] = useState(subjects[0]);
  const [isEditmode, setIseditmode] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  useEffect(() => {
    const loadSchedule = async () => {
      try {
        const storedSchedule = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedSchedule) {
          setSchedule(JSON.parse(storedSchedule));
        }
      } catch (error) {
        console.error('Failed to load schedule', error);
      }
    };
    loadSchedule();
  }, []);
  useEffect(() => {
    const saveSchedule = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(schedule));
      } catch (error) {
        console.error('Failed to save schedule', error);
      }
    };
    saveSchedule();
  }, [schedule]);
  const handleAddSchedule = () => {
    const conflict = schedule.find(
      item =>
        item.day === day &&
        item.time === time &&
        (!isEditmode || item.id !== editingItemId),
    );
    if (conflict) {
      Alert.alert(
        'Conflict',
        `There is already a subject scheduled for ${day} at ${time}.`,
      );
      return;
    }
    if (isEditmode) {
      const updatedSchedule = schedule.map(item =>
        item.id === editingItemId ? {...item, day, time, subject} : item,
      );
      setSchedule(updatedSchedule);
      setIseditmode(false);
      setEditingItemId(null);
    } else {
      const newScheduleItem = {
        id: Date.now().toString(),
        day,
        time,
        subject,
      };
      setSchedule(prev => [...prev, newScheduleItem]);
    }
    setDay(days[0]);
    setTime(times[0]);
    setSubject(subjects[0]);
  };
  const compareScheduleItems = (a, b) => {
    const dayOrder = days.indexOf(a.day) - days.indexOf(b.day);
    if (dayOrder !== 0) return dayOrder;
    return times.indexOf(a.time) - times.indexOf(b.time);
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
        <Text style={styles.title}>Class Schedule</Text>
        <View style={styles.form}>
          <Text style={styles.label}>Day</Text>
          <Dropdown label="Day" value={day} options={days} onSelect={setDay} />
          <Text style={styles.label}>Time Slot</Text>
          <Dropdown
            label="Time"
            value={time}
            options={times}
            onSelect={setTime}
          />
          <Text style={styles.label}>Subject</Text>
          <Dropdown
            label="Subject"
            value={subject}
            options={subjects}
            onSelect={setSubject}
          />
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddSchedule}>
            <Text style={styles.addButtonText}>
              {isEditmode ? 'Edit Schedule' : 'Add Schedule'}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.headerRow}>
          <Text style={[styles.cellDay, styles.headerText]}>Day</Text>
          <Text style={[styles.cellTime, styles.headerText]}>Time</Text>
          <Text style={[styles.cellSubject, styles.headerText]}>Subject</Text>
        </View>
        <FlatList
          data={[...schedule].sort(compareScheduleItems)}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View style={styles.row}>
              <Text style={styles.cellDay}>{item.day}</Text>
              <Text style={styles.cellTime}>{item.time}</Text>
              <Text style={styles.cellSubject}>{item.subject}</Text>
              <TouchableOpacity
                onPress={() => {
                  if (isEditmode && editingItemId === item.id) {
                    // Cancel editing if the same item is clicked again
                    setIseditmode(false);
                    setEditingItemId(null);
                    setDay(days[0]);
                    setTime(times[0]);
                    setSubject(subjects[0]);
                  } else {
                    // Enter edit mode
                    setDay(item.day);
                    setTime(item.time);
                    setSubject(item.subject);
                    setIseditmode(true);
                    setEditingItemId(item.id);
                  }
                }}>
                <Image
                  style={{width: 20, height: 20}}
                  source={
                    isEditmode && editingItemId === item.id
                      ? require('../../Assets/images/close.png') // Show close icon if editing this item
                      : require('../../Assets/images/edit.png') // Show edit icon otherwise
                  }
                />
              </TouchableOpacity>
            </View>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
};
export default ClassSchedule;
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
    alignSelf: 'center',
    marginTop: 20,
  },
  form: {
    marginBottom: 20,
    marginHorizontal: 10,
  },
  label: {
    color: '#6B7280',
    fontWeight: 'bold',
    marginBottom: 6,
  },
  addButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 6,
    paddingVertical: 12,
    alignItems: 'center',
  },
  addButtonText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: 'white',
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
