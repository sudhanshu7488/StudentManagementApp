import {DrawerActions} from '@react-navigation/native';
import React, {useState} from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Linking,
} from 'react-native';
const DrawerScreen = props => {
  const [showContact, setShowContact] = useState(false);
  const menuOptions = [
    {id: 1, label: 'My Profile'},
    {id: 2, label: 'Help'},
    {id: 3, label: 'Contact Us'},
    {id: 4, label: 'Logout'},
  ];
  const handlemail = () => {
    const emailLink = `mailto:sudhanshukumarme70@gmail.com`;
    Linking.openURL(emailLink);
  };
  return (
    <SafeAreaView style={{flex: 1, marginHorizontal: 10}}>
      <View style={{marginVertical: 20}}> 
        <FlatList
          data={menuOptions}
          keyExtractor={item => item.id.toString()}
          renderItem={({item}) => (
            <TouchableOpacity
              style={{
                backgroundColor: 'grey',
                paddingVertical: 10,
                marginTop: 20,
                height: 50,
                borderRadius: 35,
              }}
              onPress={async () => {
                switch (item.label) {
                  case 'My Profile':
                    props.navigation.navigate('Profile');
                    props.navigation.dispatch(DrawerActions.closeDrawer());
                    break;
                  case 'Help':
                    props.navigation.navigate('Help');
                    props.navigation.dispatch(DrawerActions.closeDrawer());
                    break;
                  case 'Contact Us':
                    setShowContact(true);
                    setTimeout(() => {
                      setShowContact(false);
                    }, 5000);

                    break;
                  case 'Logout':
                    //
                    props.navigation.navigate('Login');
                    props.navigation.dispatch(DrawerActions.closeDrawer());
                  default:
                    break;
                }
              }}>
              <Text style={{fontSize: 24, color: 'black', textAlign: 'center'}}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
        {showContact && (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: 20,
            }}>
            <TouchableOpacity onPress={() => Linking.openURL('tel:7488240521')}>
              <Image
                style={{width: 36, height: 36, marginBottom: 500}}
                source={require('../Assets/images/call.png')}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handlemail}>
              <Image
                style={{
                  width: 36,
                  height: 36,
                  marginHorizontal: 10,
                  marginBottom: 500,
                }}
                source={require('../Assets/images/mail.png')}
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};
export default DrawerScreen;
