import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import OnboardingScreen from './src/screens/OnboardingScreen'
import LoginScreen from './src/screens/LoginScreen'
import CreateAccount from './src/screens/CreateAccount'
import VerificationScreen from './src/screens/VerificationScreen'
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen'

const App = () => {
  return (
    <View style={{ flex: 1 }}>
  {/* <AnimatedLogo /> */}
  {/* <Login/> */}
  {/* <OnboardingScreen/> */}
  {/* <LoginScreen/> */}
  {/* <CreateAccount/> */}
  {/* <VerificationScreen/> */}
  <ForgotPasswordScreen/>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})