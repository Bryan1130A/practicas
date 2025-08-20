import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { StackNavigator } from '../navigator/StrackNavigator';
import { CommonActions, useNavigation } from '@react-navigation/native';

export const Screen1 = () => {
    const navigation = useNavigation();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Home</Text>
      <TouchableOpacity onPress={() => navigation.dispatch(CommonActions.navigate('Screen2'))}>
        <Text>Go to Screen2</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.dispatch(CommonActions.navigate('Screen3'))}>
        <Text>Go to Screen3</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.dispatch(CommonActions.navigate('Screen4'))}>
        <Text>Go to Screen4</Text>
      </TouchableOpacity>
    </View>

    
  )
}
