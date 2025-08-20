import React from 'react'
import { Screen1 } from '../rsc/Screan1'
import { createStackNavigator } from '@react-navigation/stack';
import { Screan2 } from '../rsc/Screan2';
import { NavigationContainer } from '@react-navigation/native';
import { Screan3 } from '../rsc/Screan3';
import { Screan4 } from '../rsc/Screan4';

const Stack = createStackNavigator();

export const StackNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Screen1" component={Screen1} />
                <Stack.Screen name="Screen2" component={Screan2} />
                <Stack.Screen name="Screen3" component={Screan3} />
                <Stack.Screen name="Screen4" component={Screan4} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}


