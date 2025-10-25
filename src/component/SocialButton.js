import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import IconComponent from './IconComponent';
const SocialButton = ({
  buttonTitle,
  iconType,
  color,
  backgroundColor,
  ...rest
}) => {
  let bgColor = backgroundColor;
  return (
    <TouchableOpacity
      style={[styles.buttonContainer, {backgroundColor: bgColor}]}
      {...rest}>
      <View style={styles.iconWrapper}>
        <IconComponent source={iconType} />
      </View>
      <View style={styles.btnTxtWrapper}>
        <Text style={[styles.buttonText, {color: color}]}>{buttonTitle}</Text>
      </View>
    </TouchableOpacity>
  );
};
export default SocialButton;
const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: 10,
    width: '100%',
    padding: 10,
    flexDirection: 'row',
    borderRadius: 50,
  },
  iconWrapper: {
    width: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnTxtWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Lato-Regular',
  },
});
