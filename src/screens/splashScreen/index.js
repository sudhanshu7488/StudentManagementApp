import React, {useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Images from '../../utils/Image';
Dimensions.get('window');
const splashData = [
  {
    id: '1',
    backgroundColor: '#a6e4d0',
    image: Images.boardone,
  },
  {
    id: '2',
    backgroundColor: '#fdeb93',
    image: Images.boardtwo,
  },
  {
    id: '3',
    backgroundColor: '#e9bcbe',
    image: Images.boardthree,
  },
];
const useCheckFirstLaunch = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const checkFirstLaunch = async () => {
      try {
        const hasLaunched = await AsyncStorage.getItem('hasLaunched');
        setTimeout(() => {
          if (hasLaunched && hasLaunched !== '') {
            navigation.replace('Login');
          } else {
            AsyncStorage.setItem('hasLaunched', 'true');
            navigation.replace('Home');
          }
        }, 2000);
      } catch (e) {
        console.log('AsyncStorage error:', e);
      }
    };
    checkFirstLaunch();
  }, [navigation]);
};
const SplashScreen = () => {
  useCheckFirstLaunch();
  const navigation = useNavigation();
  const flatListRef = useRef(null);
  const {width: screenWidth, height: screenHeight} = useWindowDimensions(); // Dynamically get screen dimensions
  const [] = useState(true);
  const scrollToNext = index => {
    if (index < splashData.length - 1) {
      flatListRef.current.scrollToIndex({index: index + 1});
    } else {
      navigation.navigate('Login');
    }
  };
  const renderItem = ({item, index}) => (
    <SafeAreaView
      style={[
        styles.container,
        {width: screenWidth, backgroundColor: item.backgroundColor},
      ]}>
      {/* Skip Button */}
      {item.id !== '3' && (
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}
      {/* Splash Image */}
      <Image
        style={[
          styles.splashImage,
          item.id === '3' && {
            width: screenWidth * 0.8,
            height: screenHeight * 0.25,
          },
          screenWidth > screenHeight && {
            // If in landscape, adjust image size
            width: screenWidth * 0.6,
            height: screenHeight * 0.4,
          },
        ]}
        source={item.image}
      />
      {/* Indicator & Next Button */}
      <View style={styles.indicatorContainer}>
        {splashData.map((_, i) => (
          <View
            key={i}
            style={[
              styles.indicator,
              {backgroundColor: i === index ? '#DA55BA' : 'white'},
            ]}
          />
        ))}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => scrollToNext(index)}>
          <Image source={Images.forward} style={styles.nextIcon} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
  return (
    <FlatList
      ref={flatListRef}
      data={splashData}
      renderItem={renderItem}
      horizontal
      pagingEnabled
      snapToAlignment="center"
      snapToInterval={screenWidth}
      decelerationRate="fast"
      showsHorizontalScrollIndicator={false}
      keyExtractor={item => item.id}
    />
  );
};
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: 'center',
  },
  skipText: {
    position: 'absolute',
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
    alignSelf: 'flex-end',
    bottom: 120,
    paddingHorizontal: 20,
  },
  splashImage: {
    alignSelf: 'center',
  },
  title: {
    color: '#DA55BA',
    fontSize: 20,
    fontWeight: '600',

    marginLeft: 16,
  },
  description: {
    color: '#FFFFFFD9',
    fontSize: 16,
    fontWeight: '400',
    marginTop: 10,
    marginLeft: 16,
    lineHeight: 24,
  },
  indicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 50,
    marginLeft: 16,
  },
  indicator: {
    width: 8,
    height: 4,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  nextButton: {
    marginLeft: 250,
  },
  nextIcon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
});
export default SplashScreen;
