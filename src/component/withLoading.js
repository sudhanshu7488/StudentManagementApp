import React from 'react';
import {ActivityIndicator, Text, View} from 'react-native';
const withLoading = WrappedComponent => {
  return ({isLoading, ...props}) => {
    if (isLoading) {
      return (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Submitting....</Text>
        </View>
      );
    }
    return <WrappedComponent {...props} />;
  };
};
export default withLoading;
