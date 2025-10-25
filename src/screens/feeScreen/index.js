import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import RazorpayCheckout from 'react-native-razorpay';
import AsyncStorage from '@react-native-async-storage/async-storage';
const FeeScreen = ({route}) => {
  const {student} = route.params || {};
  const [paymentStatus, setPaymentstatus] = useState('');
  const handlePayment = () => {
    var options = {
      description: 'Credits towards consultation',
      currency: 'INR',
      key: 'rzp_test_000GFsbNAgxq63',
      amount: '1',
      name: 'Fee Payment',
      prefill: {
        email: 'sudhanshukumarme70@gmail.com',
        contact: '7488240521',
        name: 'Razorpay Software',
      },
    };
    RazorpayCheckout.open(options)
      .then(async data => {
        setPaymentstatus('Payment Successful');
        const paymentdata = {
          enrollment: student.enrollment,
          status: 'Paid',
        };
        try {
          await AsyncStorage.setItem(
            `paymentStatus_${student.enrollment}`,
            JSON.stringify(paymentdata),
          );
        } catch (e) {
          'Error Saving Data', e;
        }
      })
      .catch(error => {
        setPaymentstatus('Paymen Failed');
        console.log(error);
      });
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.title}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: '600',
              color: 'white',
              padding: 10,
            }}>
            {student.course} Fee Structure
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '600',
              color: 'white',
              marginBottom: 10,
            }}>
            (Session 2025-29)
          </Text>
        </View>
        <View style={styles.table}>
          <View style={{flexDirection: 'row'}}>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={[styles.tabletitle, {fontWeight: '800'}]}>
                Particulars
              </Text>
            </View>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={[styles.tabletitle, {fontWeight: '800'}]}>
                Amount (Rs.)
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row'}}>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>Tuition Fee</Text>
              <Text style={styles.tabletitle}>(Per Annum)</Text>
            </View>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>1,09,603/-</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row'}}>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>University Fee</Text>
            </View>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>2,000/-</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row'}}>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>
                Security Deposit (Refundable)
              </Text>
            </View>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>5,000/-</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row'}}>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>Application Fee (One Time)</Text>
            </View>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>1,000/-</Text>
            </View>
          </View>
          <View style={{flexDirection: 'row'}}>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={[styles.tabletitle, {fontWeight: '800'}]}>
                Total (Rs.)
              </Text>
            </View>
            <View style={{width: '50%', borderWidth: 1, padding: 5}}>
              <Text style={styles.tabletitle}>
                {(109603 + 2000 + 5000 + 1000).toLocaleString('en-IN')}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity
        onPress={handlePayment}
        style={styles.button}
        activeOpacity={0.7}>
        <Text style={{fontSize: 18, fontWeight: 'bold', color: 'white'}}>
          Pay Fee
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
export default FeeScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9E4F7',
  },
  title: {
    marginHorizontal: 20,
    marginTop: 20,
    alignItems: 'center',
    backgroundColor: '#800000',
    borderColor: 'black',
    borderWidth: 1,
    borderBottomWidth: 0.5,
  },
  table: {
    marginHorizontal: 20,
    borderWidth: 1,
    borderTopWidth: 0.5,
    borderColor: 'black',
  },
  tabletitle: {
    fontSize: 14,
    color: 'black',
    fontWeight: '400',
  },
  button: {
    marginHorizontal: 20,
    width: '90%',
    backgroundColor: '#2e64e5',
    marginTop: 20,
    alignItems: 'center',
    borderRadius: 5,
    padding: 5,
    marginBottom: 10,
  },
});
