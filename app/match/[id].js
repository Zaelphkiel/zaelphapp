"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = MatchDetailsScreen;
var react_1 = require("react");
var react_native_1 = require("react-native");
var react_native_safe_area_context_1 = require("react-native-safe-area-context");
var expo_router_1 = require("expo-router");
var lucide_react_native_1 = require("lucide-react-native");
var matches_1 = require("@/mocks/matches");
var analysis_1 = require("@/mocks/analysis");
function MatchDetailsScreen() {
    var router = (0, expo_router_1.useRouter)();
    var insets = (0, react_native_safe_area_context_1.useSafeAreaInsets)();
    var id = (0, expo_router_1.useLocalSearchParams)().id;
    var _a = (0, react_1.useState)('predictions'), selectedTab = _a[0], setSelectedTab = _a[1];
    var _b = (0, react_1.useState)(false), isAnalyzing = _b[0], setIsAnalyzing = _b[1];
    var progressAnim = (0, react_1.useRef)(new react_native_1.Animated.Value(0)).current;
    var match = matches_1.mockMatches.find(function (m) { return m.id === id; });
    var analysis = match ? analysis_1.mockAnalysis[match.id] : undefined;
    (0, react_1.useEffect)(function () {
        if (isAnalyzing) {
            react_native_1.Animated.timing(progressAnim, {
                toValue: 1,
                duration: 3000,
                useNativeDriver: false,
            }).start(function () {
                setIsAnalyzing(false);
            });
        }
    }, [isAnalyzing, progressAnim]);
    if (!match) {
        router.replace('/+not-found');
        return null;
    }
    var handleAnalyze = function () {
        setIsAnalyzing(true);
        progressAnim.setValue(0);
    };
    var renderPredictions = function () {
        if (!analysis)
            return null;
        return (<react_native_1.View style={styles.sectionContainer}>
        <react_native_1.View style={styles.predictionCard}>
          <react_native_1.View style={styles.predictionHeader}>
            <lucide_react_native_1.Target size={24} color="#FFB84D"/>
            <react_native_1.Text style={styles.predictionTitle}>Match Winner Prediction</react_native_1.Text>
          </react_native_1.View>
          <react_native_1.Text style={styles.winnerName}>{analysis.overallPrediction.winner}</react_native_1.Text>
          <react_native_1.View style={styles.probabilityContainer}>
            <react_native_1.Text style={styles.probabilityLabel}>Win Probability</react_native_1.Text>
            <react_native_1.Text style={styles.probabilityValue}>
              {analysis.overallPrediction.probability.toFixed(1)}%
            </react_native_1.Text>
          </react_native_1.View>
          <react_native_1.View style={styles.probabilityBar}>
            <react_native_1.View style={[
                styles.probabilityFill,
                { width: "".concat(analysis.overallPrediction.probability, "%") },
            ]}/>
          </react_native_1.View>
          <react_native_1.View style={styles.predictionMeta}>
            <react_native_1.View style={styles.metaItem}>
              <react_native_1.Text style={styles.metaLabel}>Total Maps</react_native_1.Text>
              <react_native_1.Text style={styles.metaValue}>{analysis.overallPrediction.totalMaps}</react_native_1.Text>
            </react_native_1.View>
            <react_native_1.View style={styles.metaItem}>
              <react_native_1.Text style={styles.metaLabel}>Over 2 Maps</react_native_1.Text>
              <react_native_1.Text style={styles.metaValue}>
                {analysis.overallPrediction.over2Maps ? 'Yes' : 'No'}
              </react_native_1.Text>
            </react_native_1.View>
            <react_native_1.View style={styles.metaItem}>
              <react_native_1.Text style={styles.metaLabel}>Confidence</react_native_1.Text>
              <react_native_1.Text style={styles.metaValue}>
                {analysis.overallPrediction.confidence.toFixed(1)}%
              </react_native_1.Text>
            </react_native_1.View>
          </react_native_1.View>
        </react_native_1.View>

        <react_native_1.Text style={styles.sectionTitle}>Map-by-Map Predictions</react_native_1.Text>
        {analysis.mapPredictions.map(function (mapPred, idx) { return (<react_native_1.View key={idx} style={styles.mapPredictionCard}>
            <react_native_1.View style={styles.mapPredHeader}>
              <react_native_1.Text style={styles.mapName}>{mapPred.mapName}</react_native_1.Text>
              <react_native_1.View style={styles.mapWinnerBadge}>
                <react_native_1.Text style={styles.mapWinnerText}>{mapPred.winner}</react_native_1.Text>
              </react_native_1.View>
            </react_native_1.View>
            <react_native_1.View style={styles.mapPredBody}>
              <react_native_1.View style={styles.mapStatRow}>
                <react_native_1.Text style={styles.mapStatLabel}>Win Probability</react_native_1.Text>
                <react_native_1.Text style={styles.mapStatValue}>{mapPred.probability.toFixed(1)}%</react_native_1.Text>
              </react_native_1.View>
              <react_native_1.View style={styles.mapStatRow}>
                <react_native_1.Text style={styles.mapStatLabel}>Expected Rounds</react_native_1.Text>
                <react_native_1.Text style={styles.mapStatValue}>{mapPred.totalRounds}</react_native_1.Text>
              </react_native_1.View>
              <react_native_1.View style={styles.mapStatRow}>
                <react_native_1.Text style={styles.mapStatLabel}>Over/Under {mapPred.overUnder.line}</react_native_1.Text>
                <react_native_1.Text style={[
                    styles.mapStatValue,
                    mapPred.overUnder.prediction === 'over' ? styles.overText : styles.underText,
                ]}>
                  {mapPred.overUnder.prediction.toUpperCase()} ({mapPred.overUnder.confidence.toFixed(1)}%)
                </react_native_1.Text>
              </react_native_1.View>
            </react_native_1.View>
          </react_native_1.View>); })}
      </react_native_1.View>);
    };
    var renderAnalysis = function () {
        if (!analysis)
            return null;
        return (<react_native_1.View style={styles.sectionContainer}>
        <react_native_1.View style={styles.teamAnalysisCard}>
          <react_native_1.View style={styles.teamAnalysisHeader}>
            <react_native_1.Image source={{ uri: match.team1.logo }} style={styles.teamLogoLarge}/>
            <react_native_1.Text style={styles.teamAnalysisName}>{match.team1.name}</react_native_1.Text>
          </react_native_1.View>

          <react_native_1.View style={styles.analysisSection}>
            <react_native_1.Text style={styles.analysisSectionTitle}>Strengths</react_native_1.Text>
            {analysis.teamAnalysis.team1.strengths.map(function (strength, idx) { return (<react_native_1.View key={idx} style={styles.bulletItem}>
                <react_native_1.View style={styles.bulletDot}/>
                <react_native_1.Text style={styles.bulletText}>{strength}</react_native_1.Text>
              </react_native_1.View>); })}
          </react_native_1.View>

          <react_native_1.View style={styles.analysisSection}>
            <react_native_1.Text style={styles.analysisSectionTitle}>Weaknesses</react_native_1.Text>
            {analysis.teamAnalysis.team1.weaknesses.map(function (weakness, idx) { return (<react_native_1.View key={idx} style={styles.bulletItem}>
                <react_native_1.View style={[styles.bulletDot, styles.bulletDotRed]}/>
                <react_native_1.Text style={styles.bulletText}>{weakness}</react_native_1.Text>
              </react_native_1.View>); })}
          </react_native_1.View>

          <react_native_1.View style={styles.analysisSection}>
            <react_native_1.Text style={styles.analysisSectionTitle}>Key Players</react_native_1.Text>
            {analysis.teamAnalysis.team1.keyPlayers.map(function (player, idx) { return (<react_native_1.View key={idx} style={styles.playerCard}>
                <react_native_1.Text style={styles.playerName}>{player.name}</react_native_1.Text>
                <react_native_1.View style={styles.playerStats}>
                  <react_native_1.View style={styles.playerStat}>
                    <react_native_1.Text style={styles.playerStatLabel}>Rating</react_native_1.Text>
                    <react_native_1.Text style={styles.playerStatValue}>{player.rating.toFixed(2)}</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.playerStat}>
                    <react_native_1.Text style={styles.playerStatLabel}>K/D</react_native_1.Text>
                    <react_native_1.Text style={styles.playerStatValue}>{player.kd.toFixed(2)}</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.playerStat}>
                    <react_native_1.Text style={styles.playerStatLabel}>Form</react_native_1.Text>
                    <react_native_1.Text style={styles.playerStatValue}>{player.recentPerformance}</react_native_1.Text>
                  </react_native_1.View>
                </react_native_1.View>
              </react_native_1.View>); })}
          </react_native_1.View>

          <react_native_1.View style={styles.analysisSection}>
            <react_native_1.Text style={styles.analysisSectionTitle}>Map Pool</react_native_1.Text>
            {analysis.teamAnalysis.team1.mapPool.map(function (mapStat, idx) { return (<react_native_1.View key={idx} style={styles.mapStatCard}>
                <react_native_1.View style={styles.mapStatHeader}>
                  <react_native_1.Text style={styles.mapStatName}>{mapStat.name}</react_native_1.Text>
                  <react_native_1.Text style={styles.mapStatWinRate}>{mapStat.winRate.toFixed(1)}%</react_native_1.Text>
                </react_native_1.View>
                <react_native_1.View style={styles.mapStatDetails}>
                  <react_native_1.View style={styles.mapStatDetail}>
                    <react_native_1.Text style={styles.mapStatDetailLabel}>CT: {mapStat.ctWinRate.toFixed(1)}%</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.mapStatDetail}>
                    <react_native_1.Text style={styles.mapStatDetailLabel}>T: {mapStat.tWinRate.toFixed(1)}%</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.mapStatDetail}>
                    <react_native_1.Text style={styles.mapStatDetailLabel}>Best: {mapStat.bestSide}</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.mapStatDetail}>
                    <react_native_1.Text style={styles.mapStatDetailLabel}>{mapStat.playedCount} games</react_native_1.Text>
                  </react_native_1.View>
                </react_native_1.View>
              </react_native_1.View>); })}
          </react_native_1.View>
        </react_native_1.View>

        <react_native_1.View style={styles.teamAnalysisCard}>
          <react_native_1.View style={styles.teamAnalysisHeader}>
            <react_native_1.Image source={{ uri: match.team2.logo }} style={styles.teamLogoLarge}/>
            <react_native_1.Text style={styles.teamAnalysisName}>{match.team2.name}</react_native_1.Text>
          </react_native_1.View>

          <react_native_1.View style={styles.analysisSection}>
            <react_native_1.Text style={styles.analysisSectionTitle}>Strengths</react_native_1.Text>
            {analysis.teamAnalysis.team2.strengths.map(function (strength, idx) { return (<react_native_1.View key={idx} style={styles.bulletItem}>
                <react_native_1.View style={styles.bulletDot}/>
                <react_native_1.Text style={styles.bulletText}>{strength}</react_native_1.Text>
              </react_native_1.View>); })}
          </react_native_1.View>

          <react_native_1.View style={styles.analysisSection}>
            <react_native_1.Text style={styles.analysisSectionTitle}>Weaknesses</react_native_1.Text>
            {analysis.teamAnalysis.team2.weaknesses.map(function (weakness, idx) { return (<react_native_1.View key={idx} style={styles.bulletItem}>
                <react_native_1.View style={[styles.bulletDot, styles.bulletDotRed]}/>
                <react_native_1.Text style={styles.bulletText}>{weakness}</react_native_1.Text>
              </react_native_1.View>); })}
          </react_native_1.View>

          <react_native_1.View style={styles.analysisSection}>
            <react_native_1.Text style={styles.analysisSectionTitle}>Key Players</react_native_1.Text>
            {analysis.teamAnalysis.team2.keyPlayers.map(function (player, idx) { return (<react_native_1.View key={idx} style={styles.playerCard}>
                <react_native_1.Text style={styles.playerName}>{player.name}</react_native_1.Text>
                <react_native_1.View style={styles.playerStats}>
                  <react_native_1.View style={styles.playerStat}>
                    <react_native_1.Text style={styles.playerStatLabel}>Rating</react_native_1.Text>
                    <react_native_1.Text style={styles.playerStatValue}>{player.rating.toFixed(2)}</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.playerStat}>
                    <react_native_1.Text style={styles.playerStatLabel}>K/D</react_native_1.Text>
                    <react_native_1.Text style={styles.playerStatValue}>{player.kd.toFixed(2)}</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.playerStat}>
                    <react_native_1.Text style={styles.playerStatLabel}>Form</react_native_1.Text>
                    <react_native_1.Text style={styles.playerStatValue}>{player.recentPerformance}</react_native_1.Text>
                  </react_native_1.View>
                </react_native_1.View>
              </react_native_1.View>); })}
          </react_native_1.View>

          <react_native_1.View style={styles.analysisSection}>
            <react_native_1.Text style={styles.analysisSectionTitle}>Map Pool</react_native_1.Text>
            {analysis.teamAnalysis.team2.mapPool.map(function (mapStat, idx) { return (<react_native_1.View key={idx} style={styles.mapStatCard}>
                <react_native_1.View style={styles.mapStatHeader}>
                  <react_native_1.Text style={styles.mapStatName}>{mapStat.name}</react_native_1.Text>
                  <react_native_1.Text style={styles.mapStatWinRate}>{mapStat.winRate.toFixed(1)}%</react_native_1.Text>
                </react_native_1.View>
                <react_native_1.View style={styles.mapStatDetails}>
                  <react_native_1.View style={styles.mapStatDetail}>
                    <react_native_1.Text style={styles.mapStatDetailLabel}>CT: {mapStat.ctWinRate.toFixed(1)}%</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.mapStatDetail}>
                    <react_native_1.Text style={styles.mapStatDetailLabel}>T: {mapStat.tWinRate.toFixed(1)}%</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.mapStatDetail}>
                    <react_native_1.Text style={styles.mapStatDetailLabel}>Best: {mapStat.bestSide}</react_native_1.Text>
                  </react_native_1.View>
                  <react_native_1.View style={styles.mapStatDetail}>
                    <react_native_1.Text style={styles.mapStatDetailLabel}>{mapStat.playedCount} games</react_native_1.Text>
                  </react_native_1.View>
                </react_native_1.View>
              </react_native_1.View>); })}
          </react_native_1.View>
        </react_native_1.View>

        <react_native_1.Text style={styles.sectionTitle}>Head-to-Head History</react_native_1.Text>
        {analysis.h2h.map(function (h2hMatch, idx) { return (<react_native_1.View key={idx} style={styles.h2hCard}>
            <react_native_1.View style={styles.h2hHeader}>
              <react_native_1.Text style={styles.h2hDate}>{new Date(h2hMatch.date).toLocaleDateString()}</react_native_1.Text>
              <react_native_1.Text style={styles.h2hEvent}>{h2hMatch.event}</react_native_1.Text>
            </react_native_1.View>
            <react_native_1.View style={styles.h2hBody}>
              <react_native_1.Text style={styles.h2hWinner}>{h2hMatch.winner}</react_native_1.Text>
              <react_native_1.Text style={styles.h2hScore}>{h2hMatch.score}</react_native_1.Text>
            </react_native_1.View>
          </react_native_1.View>); })}
      </react_native_1.View>);
    };
    var renderNews = function () {
        if (!analysis || analysis.news.length === 0) {
            return (<react_native_1.View style={styles.emptyNews}>
          <lucide_react_native_1.Newspaper size={48} color="#333"/>
          <react_native_1.Text style={styles.emptyNewsText}>No recent news</react_native_1.Text>
          <react_native_1.Text style={styles.emptyNewsSubtext}>Check back for updates</react_native_1.Text>
        </react_native_1.View>);
        }
        return (<react_native_1.View style={styles.sectionContainer}>
        {analysis.news.map(function (newsItem) { return (<react_native_1.View key={newsItem.id} style={styles.newsCard}>
            <react_native_1.View style={styles.newsHeader}>
              <react_native_1.View style={[
                    styles.importanceBadge,
                    newsItem.importance === 'high' && styles.importanceHigh,
                    newsItem.importance === 'medium' && styles.importanceMedium,
                ]}>
                <react_native_1.Text style={styles.importanceText}>{newsItem.importance}</react_native_1.Text>
              </react_native_1.View>
              <react_native_1.Text style={styles.newsTime}>
                {new Date(newsItem.timestamp).toLocaleTimeString()}
              </react_native_1.Text>
            </react_native_1.View>
            <react_native_1.Text style={styles.newsTitle}>{newsItem.title}</react_native_1.Text>
            <react_native_1.Text style={styles.newsContent}>{newsItem.content}</react_native_1.Text>
          </react_native_1.View>); })}
      </react_native_1.View>);
    };
    return (<react_native_1.View style={styles.container}>
      <react_native_1.View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <react_native_1.TouchableOpacity style={styles.backButton} onPress={function () { return router.back(); }} activeOpacity={0.7}>
          <lucide_react_native_1.ChevronLeft size={24} color="#FFFFFF"/>
        </react_native_1.TouchableOpacity>
        <react_native_1.Text style={styles.headerTitle}>Match Analysis</react_native_1.Text>
        <react_native_1.View style={styles.backButton}/>
      </react_native_1.View>

      <react_native_1.ScrollView style={styles.scrollView} contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 20 }]} showsVerticalScrollIndicator={false}>
        <react_native_1.View style={styles.matchInfoCard}>
          <react_native_1.Text style={styles.eventName}>{match.event}</react_native_1.Text>
          <react_native_1.View style={styles.teamsRow}>
            <react_native_1.View style={styles.teamColumn}>
              <react_native_1.Image source={{ uri: match.team1.logo }} style={styles.teamLogoLarge}/>
              <react_native_1.Text style={styles.teamNameLarge}>{match.team1.name}</react_native_1.Text>
              <react_native_1.Text style={styles.rankingTextLarge}>#{match.team1.ranking}</react_native_1.Text>
            </react_native_1.View>

            <react_native_1.View style={styles.vsContainer}>
              {match.status === 'live' && match.currentScore ? (<react_native_1.View style={styles.liveScoreContainer}>
                  <react_native_1.Text style={styles.liveScore}>
                    {match.currentScore.team1} - {match.currentScore.team2}
                  </react_native_1.Text>
                  <react_native_1.View style={styles.liveIndicator}>
                    <react_native_1.View style={styles.liveDotSmall}/>
                    <react_native_1.Text style={styles.liveTextSmall}>LIVE</react_native_1.Text>
                  </react_native_1.View>
                </react_native_1.View>) : (<react_native_1.Text style={styles.vsText}>VS</react_native_1.Text>)}
            </react_native_1.View>

            <react_native_1.View style={styles.teamColumn}>
              <react_native_1.Image source={{ uri: match.team2.logo }} style={styles.teamLogoLarge}/>
              <react_native_1.Text style={styles.teamNameLarge}>{match.team2.name}</react_native_1.Text>
              <react_native_1.Text style={styles.rankingTextLarge}>#{match.team2.ranking}</react_native_1.Text>
            </react_native_1.View>
          </react_native_1.View>

          {!analysis && (<react_native_1.TouchableOpacity style={styles.analyzeButton} onPress={handleAnalyze} disabled={isAnalyzing} activeOpacity={0.7}>
              {isAnalyzing ? (<>
                  <react_native_1.ActivityIndicator size="small" color="#0A0A0A"/>
                  <react_native_1.Text style={styles.analyzeButtonText}>Analyzing...</react_native_1.Text>
                </>) : (<>
                  <lucide_react_native_1.Sparkles size={20} color="#0A0A0A"/>
                  <react_native_1.Text style={styles.analyzeButtonText}>Analyze with AI</react_native_1.Text>
                </>)}
            </react_native_1.TouchableOpacity>)}

          {isAnalyzing && (<react_native_1.View style={styles.progressContainer}>
              <react_native_1.View style={styles.progressBar}>
                <react_native_1.Animated.View style={[
                styles.progressFill,
                {
                    width: progressAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0%', '100%'],
                    }),
                },
            ]}/>
              </react_native_1.View>
              <react_native_1.Text style={styles.progressText}>
                Analyzing teams, players, maps, and strategies...
              </react_native_1.Text>
            </react_native_1.View>)}
        </react_native_1.View>

        {analysis && (<>
            <react_native_1.View style={styles.tabContainer}>
              <react_native_1.TouchableOpacity style={[
                styles.tab,
                selectedTab === 'predictions' && styles.tabActive,
            ]} onPress={function () { return setSelectedTab('predictions'); }} activeOpacity={0.7}>
                <lucide_react_native_1.Target size={16} color={selectedTab === 'predictions' ? '#FFB84D' : '#666'}/>
                <react_native_1.Text style={[
                styles.tabText,
                selectedTab === 'predictions' && styles.tabTextActive,
            ]}>
                  Predictions
                </react_native_1.Text>
              </react_native_1.TouchableOpacity>

              <react_native_1.TouchableOpacity style={[
                styles.tab,
                selectedTab === 'analysis' && styles.tabActive,
            ]} onPress={function () { return setSelectedTab('analysis'); }} activeOpacity={0.7}>
                <lucide_react_native_1.BarChart3 size={16} color={selectedTab === 'analysis' ? '#FFB84D' : '#666'}/>
                <react_native_1.Text style={[
                styles.tabText,
                selectedTab === 'analysis' && styles.tabTextActive,
            ]}>
                  Analysis
                </react_native_1.Text>
              </react_native_1.TouchableOpacity>

              <react_native_1.TouchableOpacity style={[
                styles.tab,
                selectedTab === 'news' && styles.tabActive,
            ]} onPress={function () { return setSelectedTab('news'); }} activeOpacity={0.7}>
                <lucide_react_native_1.Newspaper size={16} color={selectedTab === 'news' ? '#FFB84D' : '#666'}/>
                <react_native_1.Text style={[
                styles.tabText,
                selectedTab === 'news' && styles.tabTextActive,
            ]}>
                  News
                </react_native_1.Text>
              </react_native_1.TouchableOpacity>
            </react_native_1.View>

            {selectedTab === 'predictions' && renderPredictions()}
            {selectedTab === 'analysis' && renderAnalysis()}
            {selectedTab === 'news' && renderNews()}
          </>)}
      </react_native_1.ScrollView>
    </react_native_1.View>);
}
var styles = react_native_1.StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0A',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingBottom: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#1A1A1A',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
    },
    matchInfoCard: {
        backgroundColor: '#1A1A1A',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#2A2A2A',
    },
    eventName: {
        fontSize: 14,
        color: '#888',
        fontWeight: '500',
        textAlign: 'center',
        marginBottom: 20,
    },
    teamsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    teamColumn: {
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    teamLogoLarge: {
        width: 56,
        height: 56,
        borderRadius: 12,
        backgroundColor: '#2A2A2A',
    },
    teamNameLarge: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
        textAlign: 'center',
    },
    rankingTextLarge: {
        fontSize: 14,
        color: '#FFB84D',
        fontWeight: '600',
    },
    vsContainer: {
        paddingHorizontal: 20,
    },
    vsText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#666',
    },
    liveScoreContainer: {
        alignItems: 'center',
        gap: 8,
    },
    liveScore: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    liveIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    liveDotSmall: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#FF4444',
    },
    liveTextSmall: {
        fontSize: 10,
        fontWeight: '700',
        color: '#FF4444',
        letterSpacing: 1,
    },
    analyzeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFB84D',
        paddingVertical: 16,
        borderRadius: 12,
        gap: 8,
    },
    analyzeButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0A0A0A',
    },
    progressContainer: {
        marginTop: 16,
        gap: 8,
    },
    progressBar: {
        height: 4,
        backgroundColor: '#2A2A2A',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#FFB84D',
    },
    progressText: {
        fontSize: 12,
        color: '#888',
        textAlign: 'center',
    },
    tabContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        backgroundColor: '#1A1A1A',
        gap: 6,
    },
    tabActive: {
        backgroundColor: '#2A2410',
        borderWidth: 1,
        borderColor: '#FFB84D',
    },
    tabText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#666',
    },
    tabTextActive: {
        color: '#FFB84D',
    },
    sectionContainer: {
        gap: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    predictionCard: {
        backgroundColor: '#1A1510',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#FFB84D',
        gap: 12,
    },
    predictionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    predictionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFB84D',
    },
    winnerName: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    probabilityContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    probabilityLabel: {
        fontSize: 14,
        color: '#888',
    },
    probabilityValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFB84D',
    },
    probabilityBar: {
        height: 8,
        backgroundColor: '#2A2A2A',
        borderRadius: 4,
        overflow: 'hidden',
    },
    probabilityFill: {
        height: '100%',
        backgroundColor: '#FFB84D',
    },
    predictionMeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#2A2A2A',
    },
    metaItem: {
        alignItems: 'center',
        gap: 4,
    },
    metaLabel: {
        fontSize: 12,
        color: '#888',
    },
    metaValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    mapPredictionCard: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#2A2A2A',
    },
    mapPredHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    mapName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    mapWinnerBadge: {
        backgroundColor: '#2A2410',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    mapWinnerText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFB84D',
    },
    mapPredBody: {
        gap: 8,
    },
    mapStatRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    mapStatLabel: {
        fontSize: 14,
        color: '#888',
    },
    mapStatValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    overText: {
        color: '#4CAF50',
    },
    underText: {
        color: '#F44336',
    },
    teamAnalysisCard: {
        backgroundColor: '#1A1A1A',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: '#2A2A2A',
        gap: 20,
    },
    teamAnalysisHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#2A2A2A',
    },
    teamAnalysisName: {
        fontSize: 20,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    analysisSection: {
        gap: 12,
    },
    analysisSectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFB84D',
    },
    bulletItem: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'flex-start',
    },
    bulletDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#4CAF50',
        marginTop: 6,
    },
    bulletDotRed: {
        backgroundColor: '#F44336',
    },
    bulletText: {
        fontSize: 14,
        color: '#CCC',
        flex: 1,
        lineHeight: 20,
    },
    playerCard: {
        backgroundColor: '#0A0A0A',
        borderRadius: 12,
        padding: 12,
    },
    playerName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    playerStats: {
        flexDirection: 'row',
        gap: 16,
    },
    playerStat: {
        flex: 1,
    },
    playerStatLabel: {
        fontSize: 11,
        color: '#888',
        marginBottom: 2,
    },
    playerStatValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFB84D',
    },
    mapStatCard: {
        backgroundColor: '#0A0A0A',
        borderRadius: 12,
        padding: 12,
    },
    mapStatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    mapStatName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    mapStatWinRate: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFB84D',
    },
    mapStatDetails: {
        flexDirection: 'row',
        gap: 12,
    },
    mapStatDetail: {
        flex: 1,
    },
    mapStatDetailLabel: {
        fontSize: 11,
        color: '#888',
    },
    h2hCard: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#2A2A2A',
    },
    h2hHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    h2hDate: {
        fontSize: 12,
        color: '#888',
    },
    h2hEvent: {
        fontSize: 12,
        color: '#888',
        fontStyle: 'italic',
    },
    h2hBody: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    h2hWinner: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    h2hScore: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFB84D',
    },
    emptyNews: {
        alignItems: 'center',
        paddingVertical: 60,
        gap: 12,
    },
    emptyNewsText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
    },
    emptyNewsSubtext: {
        fontSize: 14,
        color: '#444',
    },
    newsCard: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: '#2A2A2A',
        gap: 8,
    },
    newsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    importanceBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        backgroundColor: '#2A2A2A',
    },
    importanceHigh: {
        backgroundColor: '#4A1A1A',
    },
    importanceMedium: {
        backgroundColor: '#3A2A1A',
    },
    importanceText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#FFB84D',
        textTransform: 'uppercase',
    },
    newsTime: {
        fontSize: 11,
        color: '#666',
    },
    newsTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    newsContent: {
        fontSize: 14,
        color: '#AAA',
        lineHeight: 20,
    },
});
