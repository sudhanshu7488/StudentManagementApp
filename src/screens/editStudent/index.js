import React, {useState} from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
const EditStudentScreen = ({route, navigation}) => {
  const {student, onSave} = route.params;
  const [editingStudent, setEditingStudent] = useState({...student});
  const handleSave = () => {
    if (!editingStudent?.firstName || !editingStudent?.lastName) {
      alert('First name and last name are required.');
      return;
    }
    onSave(editingStudent);
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Edit Student's Detail</Text>
      {editingStudent?.selectedImage && (
        <Image
          source={{uri: editingStudent.selectedImage}}
          style={styles.image}
        />
      )}
      <TouchableOpacity
        onPress={async () => {
          const result = await launchImageLibrary({
            mediaType: 'photo',
            quality: 0.7,
          });
          if (result.assets && result.assets.length > 0) {
            const uri = result.assets[0].uri;
            setEditingStudent(prev => ({...prev, selectedImage: uri}));
          }
        }}>
        <Text style={styles.editImage}>Edit Image</Text>
      </TouchableOpacity>
      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={editingStudent.firstName}
        onChangeText={text =>
          setEditingStudent(prev => ({...prev, firstName: text}))
        }
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={editingStudent.lastName}
        onChangeText={text =>
          setEditingStudent(prev => ({...prev, lastName: text}))
        }
      />
      <TextInput
        style={styles.input}
        editable={false}
        placeholder="Enrollment"
        value={editingStudent.enrollment}
        onChangeText={text =>
          setEditingStudent(prev => ({...prev, enrollment: text}))
        }
      />
      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.saveButton, {marginLeft: 10}]}>
          <Text style={styles.saveText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {flex: 1, padding: 20},
  title: {
    color: 'black',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 10,
    paddingLeft: 10,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignSelf: 'center',
    marginBottom: 20,
  },
  editImage: {
    color: '#2e64e5',
    textAlign: 'center',
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: '#2e64e5',
    padding: 10,
    borderRadius: 5,
    width: '40%',
    alignItems: 'center',
  },
  saveText: {color: '#fff', fontWeight: 'bold'},
  buttonRow: {flexDirection: 'row', justifyContent: 'center', marginTop: 10},
});
export default EditStudentScreen;
