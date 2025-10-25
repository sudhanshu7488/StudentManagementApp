import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import io from 'socket.io-client';
import Images from '../../utils/Image';
const ChatScreen = ({route, navigation}) => {
  const {userRole, userId, recieverId, senderName} = route.params;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isSelected, setIsselected] = useState(false);
  const [selectedMessageIndex, setSelectedMessageIndex] = useState(null);
  const socketRef = useRef();
  const storagekey = `chatMessage_${userId}_${recieverId}`;
  useEffect(() => {
    console.log('ChatScreen params:', route.params);
  }, []);
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const savedMessages = await AsyncStorage.getItem(storagekey);
        if (savedMessages !== null) {
          setMessages(JSON.parse(savedMessages));
        }
      } catch (e) {
        console.error('Failed to load messages', e);
      }
    };
    loadMessages();
    socketRef.current = io('http://192.168.1.5:3000', {
      auth: {
        role: userRole,
        userId: userId,
      },
    });
    socketRef.current.on('connect', () => {
      console.log('Connected to server as', userRole);
    });
    socketRef.current.on('chat message', msg => {
      console.log('Received message:', msg);
      setMessages(prev => [...prev, msg]);
    });
    socketRef.current.on('disconnect', () => {
      console.log('Disconnected from server');
    });
    return () => {
      socketRef.current.disconnect();
    };
  }, [userRole, userId]);
  useEffect(() => {
    const saveMessages = async () => {
      try {
        await AsyncStorage.setItem(storagekey, JSON.stringify(messages));
      } catch (e) {
        console.error('Failed to save messages', e);
      }
    };
    saveMessages();
  }, [messages, storagekey]);
  const sendMessage = () => {
    if (!input.trim()) return;
    const msg = {
      text: input.trim(),
      sender: userId,
      timestamp: new Date().toISOString(),
      from: userRole,
      to: recieverId,
      senderName: senderName,
    };
    socketRef.current.emit('chat message', msg);
    setInput('');
  };
  const handleDeleteMessage = index => {
    const actualIndex = messages.length - 1 - index;
    const newMessages = messages.filter((_, i) => i !== actualIndex);
    setMessages(newMessages);
    setSelectedMessageIndex(null);
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text
        style={{
          color: '#000000',
          marginTop: 20,
          fontSize: 36,
          textAlign: 'center',
          fontWeight: 'bold',
        }}>
        Messages
      </Text>
      <FlatList
        style={styles.chatList}
        data={[...messages].reverse()}
        keyExtractor={(item, index) =>
          `${item.sender}-${item.timestamp}-${index}`
        }
        renderItem={({item, index}) => {
          const isMyMessage = item.sender === userId;
          const isSelected = selectedMessageIndex === index;
          return (
            <TouchableOpacity
              onLongPress={() => setSelectedMessageIndex(index)}
              onPress={() => setSelectedMessageIndex(null)}>
              <View
                style={[
                  styles.messageBubble,
                  isMyMessage ? styles.myMessage : styles.otherMessage,
                ]}>
                <Text style={styles.messageText}>{item.text}</Text>
                <Text style={styles.messageMeta}>
                  <Text style={styles.messageMeta}>
                    {isMyMessage ? 'You' : item.senderName || 'Admin'} -{' '}
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </Text>
                </Text>
                {isSelected && (
                  <TouchableOpacity
                    onPress={() => handleDeleteMessage(index)}
                    style={[
                      styles.deleteIcon,
                      isMyMessage
                        ? styles.deleteIconSent
                        : styles.deleteIconReceived,
                    ]}>
                    <Image
                      source={Images.delete}
                      style={{width: 20, height: 20}}
                    />
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
        inverted
      />
      {isSelected && (
        <TouchableOpacity>
          <Image source={Images.delete} />
        </TouchableOpacity>
      )}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}>
        <View style={styles.inputRow}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type your message"
            style={styles.input}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={{color: 'white', fontWeight: 'bold'}}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
export default ChatScreen;
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},
  chatList: {flex: 1, padding: 10},
  inputRow: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  input: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageBubble: {
    maxWidth: '80%',
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#dcf8c6',
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f0f0f0',
  },
  messageText: {
    fontSize: 16,
  },
  messageMeta: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  deleteIcon: {
    position: 'absolute',
    top: 5,
  },
  deleteIconSent: {
    right: 100,
  },
  deleteIconReceived: {
    left: 110,
  },
});
