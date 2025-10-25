import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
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
import Images from '../../utils/Image';
import LinearGradient from 'react-native-linear-gradient';
const ProfileScreen = ({route, navigation}) => {
  const {student} = route.params || {};
  const [isEditing, setIsEditing] = useState(false);
  const [contactDetails, setContactDetails] = useState({
    phone: 'XXXXXXXXXX',
    email: 'XXXXX@gmail.com',
    address: 'XXXX',
  });
  const toggleEdit = async () => {
    if (isEditing) {
      try {
        await AsyncStorage.setItem(
          `@contactDetails_${student.enrollment}`,
          JSON.stringify(contactDetails),
        );
      } catch (e) {
        console.error('Failed to save contact details:', e);
      }
    }
    setIsEditing(prev => !prev);
  };
  useEffect(() => {
    const loadContactDetails = async () => {
      try {
        const data = await AsyncStorage.getItem(
          `@contactDetails_${student.enrollment}`,
        );
        if (data) {
          setContactDetails(JSON.parse(data));
        }
      } catch (e) {
        console.error('Failed to load contact details:', e);
      }
    };
    if (student?.enrollment) {
      loadContactDetails();
    }
  }, [student?.enrollment]);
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
      <View style={{flexDirection: 'row'}}>
        <TouchableOpacity onPress={() => navigation.navigate('Studenthome')}>
          <Image
            style={{width: 28, height: 28, marginLeft: 20, marginTop: 25}}
            source={Images.back}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 28,
            flex: 1,
            marginTop: 20,
            textAlign: 'center',
            color: 'black',
          }}>
          Profile
        </Text>
      </View>
      <View style={{paddingHorizontal: 20}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 20,

            borderBottomWidth: 1,
            borderBottomColor: '#ccc',
          }}>
          {student.selectedImage && (
            <Image
              source={{uri: student.selectedImage}}
              style={{width: 70, height: 70, borderRadius: 35}}
            />
          )}
          <View style={{flex: 1}}>
            <Text
              style={{
                marginLeft: 10,
                fontWeight: '500',
                fontSize: 24,
                color: 'black',
              }}>
              {student.firstName} {student.lastName}
            </Text>
            <Text
              style={{
                marginLeft: 10,
                fontWeight: '500',
                fontSize: 20,
                color: '#666',
              }}>
              {student.enrollment}
            </Text>
          </View>
        </View>
      </View>
      <LinearGradient
        colors={['#D9E4F7', '#DD94EE', '#A7D8F9', '#A19FF0']}
        style={{width: '90%', height: 210, top: 10, left: 20, borderRadius: 20}}
        start={{x: 0, y: 0.5}}>
        <View
          style={{
            paddingHorizontal: 20,
            borderWidth: 1,
            borderColor: '#666',
            marginTop: 20,
            borderRadius: 10,
            marginHorizontal: 20,
            paddingVertical: 10,
          }}>
          <Text style={{fontSize: 24, fontWeight: '500', color: 'black'}}>
            Academic Details
          </Text>
          <View style={{flexDirection: 'row', marginTop: 15}}>
            <Text style={[styles.label, {width: 160}]}>Course :</Text>
            <Text style={styles.value}>{student.course}</Text>
          </View>
          <View style={{flexDirection: 'row', marginTop: 15}}>
            <Text style={[styles.label, {width: 160}]}>Semester :</Text>
            <Text style={styles.value}>7</Text>
          </View>
          <View style={{flexDirection: 'row', marginTop: 15}}>
            <Text style={[styles.label, {width: 160}]}>Academic Year :</Text>
            <Text style={[styles.value, {marginTop: 5}]}>2025-2028</Text>
          </View>
        </View>
      </LinearGradient>
      <LinearGradient
        colors={['#D9E4F7', '#DD94EE', '#A7D8F9', '#A19FF0']}
        style={{width: '90%', height: 220, top: 20, left: 20, borderRadius: 20}}
        start={{x: 0, y: 0.5}}>
        <View
          style={{
            borderWidth: 1,
            marginTop: 20,
            borderColor: '#666',
            borderRadius: 10,
            marginHorizontal: 20,
            paddingVertical: 10,
            paddingHorizontal: 10,
          }}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text
              style={{
                fontSize: 24,
                fontWeight: '500',
                marginLeft: 10,
                color: 'black',
              }}>
              Contact Details
            </Text>
            <TouchableOpacity onPress={toggleEdit}>
              <Text style={{color: 'blue', fontSize: 16}}>
                {isEditing ? 'Save' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>
          {/* Phone */}
          <View style={{flexDirection: 'row', marginTop: 15}}>
            <Text style={[styles.contact, {width: 125}]}>Contact No.</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={contactDetails.phone}
                maxLength={10}
                onChangeText={text =>
                  setContactDetails({...contactDetails, phone: text})
                }
              />
            ) : (
              <Text style={styles.contactvalue}>{contactDetails.phone}</Text>
            )}
          </View>
          {/* Email */}
          <View style={{flexDirection: 'row', marginTop: 15}}>
            <Text style={[styles.contact, {width: 125}]}>Email</Text>
            {isEditing ? (
              <TextInput
                style={[styles.input, {flexShrink: 1}]}
                value={contactDetails.email}
                onChangeText={text =>
                  setContactDetails({...contactDetails, email: text})
                }
              />
            ) : (
              <Text style={[styles.contactvalue, {flexShrink: 1}]}>
                {contactDetails.email}
              </Text>
            )}
          </View>
          {/* Address */}
          <View style={{flexDirection: 'row', marginTop: 15}}>
            <Text style={[styles.contact, {width: 125}]}>Address</Text>
            {isEditing ? (
              <TextInput
                style={[styles.input]}
                value={contactDetails.address}
                onChangeText={text =>
                  setContactDetails({...contactDetails, address: text})
                }
              />
            ) : (
              <Text style={styles.contactvalue}>{contactDetails.address}</Text>
            )}
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  label: {
    fontSize: 18,
    color: '#eee',
    fontWeight: 'bold',
  },
  value: {
    color: 'blue',
    fontSize: 12,
    marginTop: 1,
  },
  contact: {
    marginLeft: 10,
    fontSize: 18,
    color: '#eee',
    fontWeight: 'bold',
  },
  contactvalue: {
    color: 'black',
    fontSize: 12,
    marginTop: 5,
  },
  input: {
    fontSize: 16,
    paddingVertical: 2,
  },
});
export default ProfileScreen;
