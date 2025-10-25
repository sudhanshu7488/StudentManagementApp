import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useState} from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import {launchImageLibrary} from 'react-native-image-picker';
import FormButton from '../../component/FormButton';
import withLoading from '../../component/withLoading';
import Images from '../../utils/Image';
const MailScreen = ({navigation, setIsloading}) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [deleteVisible, setdeleteVisible] = useState(false);
  const [mail, setMail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMeassage] = useState('');
  const handleremoveImage = () => {
    setSelectedImage(null);

    setdeleteVisible(false);
  };
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.allFiles],
      });
      setSelectedFile(result);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
      } else {
        console.error('Document Picker Error: ', err);
      }
    }
  };
  const handleSubmit = () => {
    setIsloading(true);
    setTimeout(() => {
      setIsloading(false);
      Alert.alert('Mail Sent');
    }, 2000);
  };
  const pickImage = async () => {
    const result = await launchImageLibrary({mediaType: 'photo', quality: 0.7});

    if (result.assets && result.assets.length > 0) {
      const imageUri = result.assets[0].uri;
      setSelectedImage(imageUri);

      try {
        await AsyncStorage.setItem('@selectedImageUri', imageUri);
      } catch (e) {
        console.error('Error saving image URI:', e);
      }
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('Studenthome')}>
            <Image style={styles.backIcon} source={Images.back} />
          </TouchableOpacity>
          <Text style={styles.headerText}>Compose Mail</Text>
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          <View style={styles.inlineField}>
            <Text style={styles.label}>From:</Text>
            <TextInput
              value={mail}
              onChangeText={setMail}
              style={styles.inlineInput}
              placeholder="Your email"
              placeholderTextColor="#666"
            />
          </View>

          <View style={styles.inlineField}>
            <Text style={styles.label}>To:</Text>
            <TextInput
              style={styles.inlineInput}
              editable={false}
              value="sudhanshukumarme70@gmail.com"
              placeholder="Recipient email"
            />
          </View>
          <View style={styles.inlineField}>
            <Text style={styles.label}>Subject:</Text>
            <TextInput
              value={subject}
              onChangeText={setSubject}
              style={styles.inlineInput}
              placeholder="Recipient email"
            />
          </View>

          <View style={{flexDirection: 'row'}}>
            {selectedImage && (
              <TouchableOpacity
                onPress={() => setdeleteVisible(true)}
                activeOpacity={0.7}>
                <Image
                  source={{uri: selectedImage}}
                  style={{
                    marginTop: -10,
                    width: 80,
                    height: 170,

                    alignSelf: 'center',
                    marginVertical: 20,
                  }}
                />
              </TouchableOpacity>
            )}

            <TextInput
              style={styles.textArea}
              value={message}
              onChangeText={setMeassage}
              multiline
              numberOfLines={10}
              placeholder="Your Message"
              placeholderTextColor="#ccc"
            />
          </View>
          {deleteVisible && (
            <TouchableOpacity onPress={handleremoveImage}>
              <Text style={{color: 'blue'}}>Remove Image</Text>
            </TouchableOpacity>
          )}
          {selectedFile && Array.isArray(selectedFile) && (
            <Text style={{marginVertical: 10}}>{selectedFile.name}</Text>
          )}

          <View style={styles.buttonWrapper}>
            <FormButton buttonTitle="Send" onClick={handleSubmit} />
            <TouchableOpacity onPress={pickDocument}>
              <Image
                style={{width: 40, height: 40, marginTop: 10}}
                source={Images.attachment}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={pickImage}>
              <Image
                style={{width: 40, height: 40, marginTop: 10}}
                source={Images.galleryicon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <TouchableOpacity
      onPress={() => navigation.navigate('ThreeD')}
        style={{
          marginLeft: 10,
          backgroundColor: '#eee',
          padding: 10,
          borderRadius: 10,
        }}>
        <Text style={{textAlign: 'center', color: 'black', fontSize: 18}}>
          3D View
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
const WrappedMailScreen = withLoading(MailScreen);
export default function ProfileScreenWrapper(props) {
  const [isLoading, setIsloading] = useState(false);
  return (
    <WrappedMailScreen
      {...props}
      isLoading={isLoading}
      setIsloading={setIsloading}
    />
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  backIcon: {
    width: 36,
    height: 36,
  },
  headerText: {
    flex: 1,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginRight: 36, // offset to visually center between back button and screen edge
  },
  formContainer: {
    marginTop: 30,
  },
  inlineField: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
    marginBottom: 15,
  },
  label: {
    fontSize: 18,
    color: 'black',
    width: 80,
  },
  inlineInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
    paddingLeft: 10,
    color: '#333',
  },

  textArea: {
    height: 170,

    borderRadius: 15,

    textAlignVertical: 'top',

    marginBottom: 10,
  },
  buttonWrapper: {
    flexDirection: 'row',
    width: '25%',
    alignItems: 'center',
  },
});
