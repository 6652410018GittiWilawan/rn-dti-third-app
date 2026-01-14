import { Stack } from "expo-router";

export default function RootLayout() {
  return (
  <Stack>
    <Stack.Screen name="index" options={{
      headerTitleAlign:"center",
      headerStyle:{
        backgroundColor:"#240144"
      },
      headerTitleStyle:{
        color:"#145295",
      }
    }}/>
    <Stack.Screen name="signin" options={{
      headerBackButtonDisplayMode: "minimal",
      title:"SIGIN DTI-SAU"
    }}/>
    <Stack.Screen name="signup" options={{}}/>
  </Stack>
  )
}
