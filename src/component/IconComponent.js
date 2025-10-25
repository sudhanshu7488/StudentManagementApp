import React from 'react';
import {Image, StyleSheet} from 'react-native';
const IconComponent = ({source, imageStyleProps}) => {
  return <Image source={source} style={[styles.icon, imageStyleProps]} />;
};
export default IconComponent;
const styles = StyleSheet.create({
  icon: {
    marginLeft: 10,
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
