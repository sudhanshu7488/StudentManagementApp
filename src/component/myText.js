import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
const MyText = ({initialText}) => {
  const [text, setText] = useState(initialText || '');
  const changeText = () => {
    setText(prevText =>
      prevText === initialText ? 'Text Updated!' : initialText,
    );
  };
  return (
    <View style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
      <Text style={{fontSize: 20, color: 'black', marginBottom: 5}}>
        {text}
      </Text>
      <TouchableOpacity
        onPress={changeText}
        style={{backgroundColor: 'blue', padding: 10, borderRadius: 5}}>
        <Text style={{color: 'white', fontSize: 16}}>Change Text</Text>
      </TouchableOpacity>
    </View>
  );
};
export default MyText;
