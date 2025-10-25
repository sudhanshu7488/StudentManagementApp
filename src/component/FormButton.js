import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
const FormButton = ({
  onClick,
  buttonTitle,

  imageSource,
  buttonprops,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.buttonContainer, buttonprops, {flexDirection: 'row'}]}
      onPress={onClick}>
      <View style={styles.innerContainer}>
        {imageSource && <Image source={imageSource} style={styles.iconStyle} />}
        <Text style={styles.buttonText}>{buttonTitle}</Text>
      </View>
    </TouchableOpacity>
  );
};
export default FormButton;
const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: 10,
    backgroundColor: '#2e64e5',
    padding: 10,
    borderRadius: 10,
    justifyContent: 'center',
  },
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyle: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'Lato-Regular',
  },
});
