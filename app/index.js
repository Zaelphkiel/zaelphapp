"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = HomeScreen;
var react_1 = require("react");
var react_native_1 = require("react-native");
var react_native_safe_area_context_1 = require("react-native-safe-area-context");
var expo_router_1 = require("expo-router");
var lucide_react_native_1 = require("lucide-react-native");
var matches_1 = require("@/mocks/matches");
function HomeScreen() {
    var router = (0, expo_router_1.useRouter)();
    var insets = (0, react_native_safe_area_context_1.useSafeAreaInsets)();
    var _a = (0, react_1.useState)('live'), selectedTab = _a[0], setSelectedTab = _a[1];
    var _b = (0, react_1.useState)(matches_1.mockMatches), matches = _b[0], setMatches = _b[1];
    var pulseAnim = (0, react_1.useRef)(new react_native_1.Animated.Value(1)).current;
    (0, react_1.useEffect)(function () {
        react_native_1.Animated.loop(react_native_1.Animated.sequence([
            react_native_1.Animated.timing(pulseAnim, {
                toValue: 1.3,
                duration: 1000,
                useNativeDriver: true,
            }),
            react_native_1.Animated.timing(pulseAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
        ])).start();
        var interval = setInterval(function () {
            setMatches(function (prev) {
                return prev.map(function (match) {
                    if (match.status === 'live' && match.currentMap) {
                        var team1Change = Math.random() > 0.5 ? 1 : 0;
                        var team2Change = team1Change === 0 && Math.random() > 0.7 ? 1 : 0;
                        return __assign(__assign({}, match), { currentMap: __assign(__assign({}, match.currentMap), { score: {
                                    team1: Math.min(match.currentMap.score.team1 + team1Change, 16),
                                    team2: Math.min(match.currentMap.score.team2 + team2Change, 16),
                                } }) });
                    }
                    return match;
                });
            });
        }, 5000);
        return function () { return clearInterval(interval); };
    }, [pulseAnim]);
    var liveMatches = matches.filter(function (m) { return m.status === 'live'; });
    var upcomingMatches = matches.filter(function (m) { return m.status === 'upcoming'; });
    var formatTime = function (timestamp) {
        var date = new Date(timestamp);
        var now = new Date();
        var diff = date.getTime() - now.getTime();
        var hours = Math.floor(diff / (1000 * 60 * 60));
        var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        if (hours > 24) {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        }
        if (hours > 0) {
            return "in ".concat(hours, "h ").concat(minutes, "m");
        }
        return "in ".concat(minutes, "m");
    };
    var renderMatch = function (match) {
        var _a;
        var isLive = match.status === 'live';
        return (<react_native_1.TouchableOpacity key={match.id} style={[
                styles.matchCard,
                isLive && styles.matchCardLive,
            ]} onPress={function () { return router.push("/match/".concat(match.id)); }} activeOpacity={0.7}>
        {isLive && (<react_native_1.View style={styles.liveIndicatorContainer}>
            <react_native_1.Animated.View style={[
                    styles.livePulse,
                    { transform: [{ scale: pulseAnim }] },
                ]}/>
            <react_native_1.View style={styles.liveDot}/>
            <react_native_1.Text style={styles.liveText}>LIVE</react_native_1.Text>
          </react_native_1.View>)}

        <react_native_1.View style={styles.matchHeader}>
          <react_native_1.Text style={styles.eventText}>{match.event}</react_native_1.Text>
          <react_native_1.View style={styles.formatBadge}>
            <react_native_1.Text style={styles.formatText}>{match.format}</react_native_1.Text>
          </react_native_1.View>
        </react_native_1.View>

        <react_native_1.View style={styles.teamsContainer}>
          <react_native_1.View style={styles.teamRow}>
            <react_native_1.View style={styles.teamInfo}>
              <react_native_1.Image source={{ uri: match.team1.logo }} style={styles.teamLogo}/>
              <react_native_1.View style={styles.teamDetails}>
                <react_native_1.Text style={styles.teamName}>{match.team1.name}</react_native_1.Text>
                <react_native_1.View style={styles.teamStats}>
                  <react_native_1.Text style={styles.rankingText}>#{match.team1.ranking}</react_native_1.Text>
                  <react_native_1.View style={styles.formContainer}>
                    {match.team1.recentForm.map(function (result, idx) { return (<react_native_1.View key={idx} style={[
                    styles.formDot,
                    result === 'W'
                        ? styles.formWin
                        : result === 'L'
                            ? styles.formLoss
                            : styles.formDraw,
                ]}/>); })}
                  </react_native_1.View>
                </react_native_1.View>
              </react_native_1.View>
            </react_native_1.View>
            {isLive && match.currentScore && (<react_native_1.Text style={styles.scoreText}>{match.currentScore.team1}</react_native_1.Text>)}
          </react_native_1.View>

          <react_native_1.View style={styles.teamRow}>
            <react_native_1.View style={styles.teamInfo}>
              <react_native_1.Image source={{ uri: match.team2.logo }} style={styles.teamLogo}/>
              <react_native_1.View style={styles.teamDetails}>
                <react_native_1.Text style={styles.teamName}>{match.team2.name}</react_native_1.Text>
                <react_native_1.View style={styles.teamStats}>
                  <react_native_1.Text style={styles.rankingText}>#{match.team2.ranking}</react_native_1.Text>
                  <react_native_1.View style={styles.formContainer}>
                    {match.team2.recentForm.map(function (result, idx) { return (<react_native_1.View key={idx} style={[
                    styles.formDot,
                    result === 'W'
                        ? styles.formWin
                        : result === 'L'
                            ? styles.formLoss
                            : styles.formDraw,
                ]}/>); })}
                  </react_native_1.View>
                </react_native_1.View>
              </react_native_1.View>
            </react_native_1.View>
            {isLive && match.currentScore && (<react_native_1.Text style={styles.scoreText}>{match.currentScore.team2}</react_native_1.Text>)}
          </react_native_1.View>
        </react_native_1.View>

        {isLive && match.currentMap && (<react_native_1.View style={styles.currentMapContainer}>
            <react_native_1.Text style={styles.currentMapText}>{match.currentMap.name}</react_native_1.Text>
            <react_native_1.View style={styles.mapScoreContainer}>
              <react_native_1.Text style={styles.mapScore}>
                {match.currentMap.score.team1} - {match.currentMap.score.team2}
              </react_native_1.Text>
            </react_native_1.View>
          </react_native_1.View>)}

        {!isLive && (<react_native_1.View style={styles.timeContainer}>
            <lucide_react_native_1.Clock size={14} color="#FFB84D"/>
            <react_native_1.Text style={styles.timeText}>{formatTime(match.startTime)}</react_native_1.Text>
          </react_native_1.View>)}

        <react_native_1.View style={styles.mapsContainer}>
          {(_a = match.maps) === null || _a === void 0 ? void 0 : _a.map(function (map, idx) { return (<react_native_1.View key={idx} style={styles.mapBadge}>
              <react_native_1.Text style={styles.mapText}>{map}</react_native_1.Text>
            </react_native_1.View>); })}
        </react_native_1.View>
      </react_native_1.TouchableOpacity>);
    };
    return (<react_native_1.View style={styles.container}>
      <react_native_1.View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <react_native_1.View style={styles.headerTop}>
          <react_native_1.Text style={styles.headerTitle}>CS2 Analytics</react_native_1.Text>
          <react_native_1.TouchableOpacity style={styles.filterButton}>
            <lucide_react_native_1.Filter size={20} color="#FFB84D"/>
          </react_native_1.TouchableOpacity>
        </react_native_1.View>
        <react_native_1.Text style={styles.headerSubtitle}>
          AI-Powered Match Analysis & Predictions
        </react_native_1.Text>
      </react_native_1.View>

      <react_native_1.View style={styles.tabContainer}>
        <react_native_1.TouchableOpacity style={[
            styles.tab,
            selectedTab === 'live' && styles.tabActive,
        ]} onPress={function () { return setSelectedTab('live'); }} activeOpacity={0.7}>
          <lucide_react_native_1.Activity size={18} color={selectedTab === 'live' ? '#FFB84D' : '#666'}/>
          <react_native_1.Text style={[
            styles.tabText,
            selectedTab === 'live' && styles.tabTextActive,
        ]}>
            Live ({liveMatches.length})
          </react_native_1.Text>
        </react_native_1.TouchableOpacity>

        <react_native_1.TouchableOpacity style={[
            styles.tab,
            selectedTab === 'upcoming' && styles.tabActive,
        ]} onPress={function () { return setSelectedTab('upcoming'); }} activeOpacity={0.7}>
          <lucide_react_native_1.TrendingUp size={18} color={selectedTab === 'upcoming' ? '#FFB84D' : '#666'}/>
          <react_native_1.Text style={[
            styles.tabText,
            selectedTab === 'upcoming' && styles.tabTextActive,
        ]}>
            Upcoming ({upcomingMatches.length})
          </react_native_1.Text>
        </react_native_1.TouchableOpacity>
      </react_native_1.View>

      <react_native_1.ScrollView style={styles.scrollView} contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]} showsVerticalScrollIndicator={false}>
        {selectedTab === 'live' ? (liveMatches.length > 0 ? (liveMatches.map(renderMatch)) : (<react_native_1.View style={styles.emptyState}>
              <lucide_react_native_1.Activity size={48} color="#333"/>
              <react_native_1.Text style={styles.emptyText}>No live matches</react_native_1.Text>
              <react_native_1.Text style={styles.emptySubtext}>
                Check upcoming matches for scheduled games
              </react_native_1.Text>
            </react_native_1.View>)) : (upcomingMatches.map(renderMatch))}
      </react_native_1.ScrollView>
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0A',
    },
    header: {
        paddingHorizontal: 20,
        paddingBottom: 16,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#888',
        marginTop: 4,
    },
    filterButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#1A1A1A',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 12,
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: '#1A1A1A',
        gap: 8,
    },
    tabActive: {
        backgroundColor: '#2A2410',
        borderWidth: 1,
        borderColor: '#FFB84D',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },
    tabTextActive: {
        color: '#FFB84D',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    matchCard: {
        backgroundColor: '#1A1A1A',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#2A2A2A',
    },
    matchCardLive: {
        borderColor: '#FFB84D',
        backgroundColor: '#1A1510',
    },
    liveIndicatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    livePulse: {
        position: 'absolute',
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#FF4444',
        opacity: 0.3,
    },
    liveDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FF4444',
    },
    liveText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FF4444',
        letterSpacing: 1,
    },
    matchHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    eventText: {
        fontSize: 13,
        color: '#888',
        fontWeight: '500',
        flex: 1,
    },
    formatBadge: {
        backgroundColor: '#2A2A2A',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    formatText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#FFB84D',
    },
    teamsContainer: {
        gap: 16,
    },
    teamRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    teamInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 12,
    },
    teamLogo: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#2A2A2A',
    },
    teamDetails: {
        flex: 1,
        gap: 4,
    },
    teamName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    teamStats: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    rankingText: {
        fontSize: 12,
        color: '#FFB84D',
        fontWeight: '600',
    },
    formContainer: {
        flexDirection: 'row',
        gap: 3,
    },
    formDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    formWin: {
        backgroundColor: '#4CAF50',
    },
    formLoss: {
        backgroundColor: '#F44336',
    },
    formDraw: {
        backgroundColor: '#888',
    },
    scoreText: {
        fontSize: 28,
        fontWeight: '800',
        color: '#FFFFFF',
        marginLeft: 16,
    },
    currentMapContainer: {
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#2A2A2A',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    currentMapText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFB84D',
    },
    mapScoreContainer: {
        backgroundColor: '#2A2A2A',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    mapScore: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    timeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#2A2A2A',
    },
    timeText: {
        fontSize: 13,
        color: '#FFB84D',
        fontWeight: '600',
    },
    mapsContainer: {
        flexDirection: 'row',
        gap: 6,
        marginTop: 12,
        flexWrap: 'wrap',
    },
    mapBadge: {
        backgroundColor: '#2A2A2A',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    mapText: {
        fontSize: 11,
        color: '#888',
        fontWeight: '500',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
        gap: 12,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
    },
    emptySubtext: {
        fontSize: 14,
        color: '#444',
        textAlign: 'center',
        paddingHorizontal: 40,
    },
});
