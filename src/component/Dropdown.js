import React, {useState} from 'react';
import { View, TouchableOpacity, Modal, Image, Text, StyleSheet, ScrollView } from 'react-native';
const Dropdown = ({ value, options, onSelect, dropStyle}) => {
  const [show, setShow] = useState(false);
  return (
    <View style={[styles.pickerWrapper, dropStyle]}>
      <TouchableOpacity onPress={() => setShow(true)} style={styles.dropdown}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={styles.dropdownText}>{value}</Text>
          <Image
            style={{width: 20, height: 20}}
            source={require('../Assets/images/dropdownarrow.png')}
          />
        </View>
      </TouchableOpacity>
      <Modal transparent visible={show} animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setShow(false)}>
          <View style={styles.dropdownModal}>
            <ScrollView>
              {options.map(option => (
                <TouchableOpacity
                  key={option}
                  onPress={() => {
                    onSelect(option);
                    setShow(false);
                  }}
                  style={styles.dropdownItem}>
                  <Text style={styles.dropdownItemText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};
export default Dropdown;
const styles = StyleSheet.create ({
    pickerWrapper: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 6,
    marginBottom: 10,
    backgroundColor: 'white',
  },
  dropdown: {
    padding: 10,
  },
  dropdownText: {
    color: '#000',
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#000000aa',
  },
  dropdownModal: {
    marginHorizontal: 40,
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 8,
    maxHeight: 300,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#000',
  },
})