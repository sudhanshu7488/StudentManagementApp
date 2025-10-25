import React from 'react';
import {View, TextInput, StyleSheet, Image} from 'react-native';
import IconComponent from './IconComponent';
const FormInput = props => {
  const {
    labelvalue,
    placeholderText,
    iconType,
    rightIcon,
    maxlength,
    keyboardType,
    onMyChangeText,
    multiline = false,
    styleProps,
    viewprops,
    imageStyle,
  } = props;
  return (
    <View style={[styles.inputContainer, styleProps]}>
      {iconType && (
        <>
          <IconComponent source={iconType} imageStyleProps={imageStyle} />
          <View
            style={[
              {
                borderWidth: 0.3,
                height: 40,
                marginLeft: 10,
                borderColor: '#666',
              },
              viewprops,
            ]}
          />
        </>
      )}
      <TextInput
        value={labelvalue}
        style={styles.input}
        numberOfLines={1}
        keyboardType={keyboardType}
        placeholder={placeholderText}
        placeholderTextColor="#666"
        maxLength={maxlength}
        onChangeText={onMyChangeText}
        multiline={multiline}
        {...props}
      />
      {rightIcon && <View style={styles.rightIconStyle}>{rightIcon}</View>}
    </View>
  );
};
export default FormInput;
const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 5,
    marginBottom: 10,
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderRadius: 25,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  iconStyle: {
    padding: 10,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRightColor: '#ccc',
    borderRightWidth: 1,
    width: 50,
  },
  input: {
    padding: 10,
    flex: 1,
    fontSize: 16,
    fontFamily: 'Lato-Regular',
    color: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputField: {
    padding: 10,
    marginTop: 5,
    marginBottom: 10,
    fontSize: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
});
