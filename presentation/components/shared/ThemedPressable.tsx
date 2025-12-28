import React from 'react';
import { Pressable, PressableProps, Text } from 'react-native';

interface Props extends PressableProps {
    children: string;
}
const ThemedPressable = ({children, ...rest}:Props) => {
  return (
    <Pressable style={{ backgroundColor: 'black', paddingVertical:10, paddingHorizontal: 20, margin:10, borderRadius: 100}} {...rest}>
      <Text style={{color:'white',}}>{children}</Text>
    </Pressable>
  )
}

export default ThemedPressable