"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = RootLayout;
// template
var react_query_1 = require("@tanstack/react-query");
var expo_router_1 = require("expo-router");
var SplashScreen = require("expo-splash-screen");
var react_1 = require("react");
var react_native_gesture_handler_1 = require("react-native-gesture-handler");
// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();
var queryClient = new react_query_1.QueryClient();
function RootLayoutNav() {
    return (<expo_router_1.Stack screenOptions={{ headerBackTitle: "Back" }}>
      <expo_router_1.Stack.Screen name="index" options={{ headerShown: false }}/>
      <expo_router_1.Stack.Screen name="match/[id]" options={{ headerShown: false }}/>
    </expo_router_1.Stack>);
}
function RootLayout() {
    (0, react_1.useEffect)(function () {
        SplashScreen.hideAsync();
    }, []);
    return (<react_query_1.QueryClientProvider client={queryClient}>
      <react_native_gesture_handler_1.GestureHandlerRootView>
        <RootLayoutNav />
      </react_native_gesture_handler_1.GestureHandlerRootView>
    </react_query_1.QueryClientProvider>);
}
