"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = NotFoundScreen;
var expo_router_1 = require("expo-router");
var react_native_1 = require("react-native");
var lucide_react_native_1 = require("lucide-react-native");
function NotFoundScreen() {
    return (<>
      <expo_router_1.Stack.Screen options={{ title: "Not Found" }}/>
      <react_native_1.View style={styles.container}>
        <lucide_react_native_1.AlertCircle size={64} color="#FFB84D"/>
        <react_native_1.Text style={styles.title}>Match not found</react_native_1.Text>
        <react_native_1.Text style={styles.subtitle}>This match doesn&apos;t exist or has been removed</react_native_1.Text>

        <expo_router_1.Link href="/" style={styles.link}>
          <react_native_1.Text style={styles.linkText}>Back to Matches</react_native_1.Text>
        </expo_router_1.Link>
      </react_native_1.View>
    </>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        backgroundColor: '#0A0A0A',
        gap: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: "800",
        color: '#FFFFFF',
        marginTop: 16,
    },
    subtitle: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center',
    },
    link: {
        marginTop: 20,
        paddingVertical: 12,
        paddingHorizontal: 24,
        backgroundColor: '#FFB84D',
        borderRadius: 12,
    },
    linkText: {
        fontSize: 16,
        fontWeight: '600',
        color: "#0A0A0A",
    },
});
