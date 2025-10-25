import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  ImageBackground,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Images from '../../utils/Image';
const HomeScreen = ({navigation}) => {
  const [start, setStart] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    AsyncStorage.setItem('hasLaunched', JSON.stringify(true));
  }, []);
  const handleStart = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStart(true);
    }, 1500);
  };
  return (
    <ImageBackground
      source={Images.homebg}
      style={StyleSheet.absoluteFillObject}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      />
      <SafeAreaView style={styles.safeArea}>
        <View style={{flex: 1, justifyContent: 'flex-end', paddingBottom: 100}}>
          <TouchableOpacity
            disabled={loading || start}
            style={styles.startButton}
            onPress={handleStart}>
            {loading ? (
              <ActivityIndicator
                size="large"
                color="#2762AD"
                style={{padding: 16}}
              />
            ) : (
              <Text style={styles.animatedText}>Student Management</Text>
            )}
          </TouchableOpacity>
          {start && (
            <TouchableOpacity
              style={styles.getStartedButton}
              onPress={() => navigation.navigate('Login')}>
              <Text style={styles.getStartedText}>Get Started</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};
export default HomeScreen;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  animatedText: {
    textAlign: 'center',
    fontSize: 30,
    color: '#2762AD',
    padding: 16,
  },
  startButton: {
    width: '90%',
    backgroundColor: 'white',
    alignSelf: 'center',
    marginVertical: 90,
    justifyContent: 'center',
    borderRadius: 15,
  },
  getStartedButton: {
    backgroundColor: 'white',
    alignSelf: 'flex-end',
    marginRight: 20,
    borderRadius: 24,
    width: '50%',
    alignItems: 'center',
  },
  getStartedText: {
    color: '#2762AD',
    fontSize: 36,
  },
});
