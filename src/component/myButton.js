import React, {Component} from 'react';
import {Text, TouchableOpacity} from 'react-native';
export default class MyButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
      pressed: false,
      buttonText: props.title,
    };
  }
  handlePress = () => {
    this.setState(prevState => ({
      pressed: !prevState.pressed,
      buttonText: prevState.pressed ? this.props.title : 'Pressed!', // Toggle text
    }));
    if (this.props.onPress) {
      this.props.onPress();
    }
  };
  render() {
    const {title, onPress} = this.props;
    return (
      <TouchableOpacity
        onPress={this.handlePress}
        activeOpacity={0.5}
        //   underlayColor={'blue'} //only used in TouchableHighlight
        style={{
          width: this.state.pressed ? '50%' : '80%',
          height: this.state.pressed ? 70 : 50,
          borderRadius: this.state.pressed ? 5 : 20,
          backgroundColor: this.state.pressed ? 'grey' : 'red',
        }}>
        <Text
          style={{
            fontSize: 24,
            color: 'white',
            alignSelf: 'center',
            textAlign: 'center',
            marginVertical: 7,
          }}>
          {this.state.buttonText}
        </Text>
      </TouchableOpacity>
    );
  }
}
