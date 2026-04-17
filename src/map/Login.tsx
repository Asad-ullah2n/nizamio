import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AppButton from './AppButton'
import Input from './Input'
import VerifyOTPButton from './VerifyOtpButton'

const Login = () => {
  return (
   <SafeAreaView style={{flex:1, justifyContent:'center', alignItems:'center', paddingHorizontal:12, backgroundColor:'red'}}>
  <AppButton onPress={() => console.log('Button Pressed')} title="Login" />
    <Input placeholder='Username'/>
    <VerifyOTPButton/>
   </SafeAreaView>
  )
}

export default Login

const styles = StyleSheet.create({})