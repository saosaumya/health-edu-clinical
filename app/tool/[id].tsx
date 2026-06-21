import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/app-context';
import { C } from '@/constants/theme';
import conditions from '@/constants/conditions';

export default function ToolDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, toggleSaved } = useApp();

  const cond = conditions.find(c => c.id === id);
  if (!cond || !user) return null;

  const isSaved = user.savedTools.includes(cond.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom + 24 }}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Pressable onPress={() => toggleSaved(cond.id)}>
          <Text style={styles.starBtn}>{isSaved ? '⭐' : '☆'}</Text>
        </Pressable>
      </View>

      <View style={styles.heroSection}>
        <Text style={styles.heroIcon}>{cond.icon}</Text>
        <Text style={styles.heroTitle}>{cond.name}</Text>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>{cond.category}</Text>
        </View>
        <Text style={styles.prevalence}>{cond.prevalence}</Text>
      </View>

      {/* Why underdiagnosed */}
      <View style={[styles.section, styles.whyCard]}>
        <Text style={styles.whyLabel}>Why this is under-diagnosed</Text>
        <Text style={styles.whyText}>{cond.whyUnderdiagnosed}</Text>
      </View>

      {/* Screening Tool */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Screening Tool</Text>
        <View style={styles.toolCard}>
          <Text style={styles.toolName}>{cond.screeningTool.name}</Text>
          {cond.screeningTool.validated && (
            <View style={styles.validatedBadge}>
              <Text style={styles.validatedText}>✓ Validated</Text>
            </View>
          )}
          {cond.screeningTool.sensitivity && (
            <Text style={styles.toolStats}>
              Sensitivity: {cond.screeningTool.sensitivity} · Specificity: {cond.screeningTool.specificity}
            </Text>
          )}
          <Text style={styles.toolSource}>{cond.screeningTool.source}</Text>

          <Text style={styles.interpTitle}>Interpretation</Text>
          {cond.screeningTool.interpretation.map((interp, i) => (
            <View key={i} style={styles.interpRow}>
              <Text style={styles.interpRange}>{interp.range}</Text>
              <Text style={styles.interpMeaning}>{interp.meaning}</Text>
            </View>
          ))}

          <Pressable
            onPress={() => router.push(`/tool/screener?conditionId=${cond.id}`)}
            style={styles.runButton}
          >
            <Text style={styles.runButtonText}>Run Screener →</Text>
          </Pressable>
        </View>
      </View>

      {/* Conversation Tips */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💬 Destigmatizing Conversation Tips</Text>
        {cond.conversationTips.map((tip, i) => (
          <View key={i} style={styles.tipCard}>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </View>

      {/* Documentation */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Documentation Guide</Text>

        <Text style={styles.subHead}>Problem List Entries</Text>
        <View style={styles.codeBlock}>
          {cond.documentationGuide.problemList.map((p, i) => (
            <Text key={i} style={styles.codeText}>• {p}</Text>
          ))}
        </View>

        <Text style={styles.subHead}>Dot Phrases</Text>
        {cond.documentationGuide.dotPhrases.map((dp, i) => (
          <View key={i} style={styles.dotPhraseCard}>
            <Text style={styles.dotPhraseName}>{dp.name}</Text>
            <Text style={styles.dotPhraseContent}>{dp.content}</Text>
          </View>
        ))}

        <Text style={styles.subHead}>After Visit Summary (AVS)</Text>
        <View style={styles.avsCard}>
          <Text style={styles.avsText}>{cond.documentationGuide.avs}</Text>
        </View>
      </View>

      {/* Patient Resources */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🤝 Patient Resources</Text>
        {cond.patientResources.map((r, i) => (
          <View key={i} style={styles.resourceCard}>
            <Text style={styles.resourceName}>{r.name}</Text>
            <Text style={styles.resourceDesc}>{r.description}</Text>
          </View>
        ))}
      </View>

      {/* Next Steps */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>➡️ Next Steps</Text>

        <Text style={styles.subHead}>Immediate Actions</Text>
        {cond.nextSteps.immediate.map((step, i) => (
          <View key={i} style={styles.stepRow}>
            <Text style={styles.stepNumber}>{i + 1}</Text>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}

        <Text style={styles.subHead}>Social Work Consult</Text>
        <View style={styles.socialWorkCard}>
          <Text style={styles.swLabel}>When:</Text>
          <Text style={styles.swText}>{cond.nextSteps.socialWork.when}</Text>
          <Text style={[styles.swLabel, { marginTop: 8 }]}>How:</Text>
          <Text style={styles.swText}>{cond.nextSteps.socialWork.how}</Text>
        </View>

        <Text style={styles.subHead}>Referrals to Consider</Text>
        <View style={styles.referralRow}>
          {cond.nextSteps.referrals.map((ref, i) => (
            <View key={i} style={styles.referralChip}>
              <Text style={styles.referralText}>{ref}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: {},
  backText: { fontSize: 14, color: '#888' },
  starBtn: { fontSize: 24 },

  heroSection: { alignItems: 'center', paddingHorizontal: 24, paddingBottom: 24 },
  heroIcon: { fontSize: 48, marginBottom: 8 },
  heroTitle: { fontSize: 24, fontWeight: '800', color: '#111', textAlign: 'center' },
  heroBadge: { backgroundColor: C.navyFaint, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, marginTop: 8 },
  heroBadgeText: { fontSize: 12, fontWeight: '600', color: C.navy },
  prevalence: { fontSize: 13, color: '#888', marginTop: 8, textAlign: 'center', lineHeight: 18 },

  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#111', marginBottom: 12 },
  subHead: { fontSize: 13, fontWeight: '700', color: C.slate, marginTop: 12, marginBottom: 6 },

  whyCard: { backgroundColor: C.amberFaint, marginHorizontal: 20, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#FDE68A' },
  whyLabel: { fontSize: 12, fontWeight: '700', color: C.amber, marginBottom: 6, letterSpacing: 0.3 },
  whyText: { fontSize: 13, color: '#92400E', lineHeight: 19 },

  toolCard: { backgroundColor: C.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: C.border },
  toolName: { fontSize: 15, fontWeight: '700', color: '#111', marginBottom: 6 },
  validatedBadge: { alignSelf: 'flex-start', backgroundColor: C.greenFaint, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, marginBottom: 6 },
  validatedText: { fontSize: 11, fontWeight: '700', color: C.green },
  toolStats: { fontSize: 12, color: C.teal, fontWeight: '600', marginBottom: 4 },
  toolSource: { fontSize: 11, color: '#999', marginBottom: 12 },
  interpTitle: { fontSize: 13, fontWeight: '700', color: C.slate, marginBottom: 6 },
  interpRow: { flexDirection: 'row', marginBottom: 6, gap: 10 },
  interpRange: { fontSize: 12, fontWeight: '700', color: C.navy, minWidth: 80 },
  interpMeaning: { fontSize: 12, color: '#555', flex: 1, lineHeight: 17 },
  runButton: { backgroundColor: C.teal, borderRadius: 24, paddingVertical: 14, alignItems: 'center', marginTop: 14 },
  runButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },

  tipCard: { backgroundColor: C.card, borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: C.border },
  tipText: { fontSize: 13, color: '#444', lineHeight: 19 },

  codeBlock: { backgroundColor: '#F1F5F9', borderRadius: 10, padding: 12 },
  codeText: { fontSize: 13, color: C.slate, fontFamily: 'monospace', lineHeight: 20 },

  dotPhraseCard: { backgroundColor: '#F1F5F9', borderRadius: 10, padding: 12, marginBottom: 8 },
  dotPhraseName: { fontSize: 13, fontWeight: '800', color: C.navy, fontFamily: 'monospace', marginBottom: 4 },
  dotPhraseContent: { fontSize: 12, color: C.slate, fontFamily: 'monospace', lineHeight: 18 },

  avsCard: { backgroundColor: C.tealFaint, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#99F6E4' },
  avsText: { fontSize: 13, color: C.tealDark, lineHeight: 19 },

  resourceCard: { backgroundColor: C.card, borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: C.border },
  resourceName: { fontSize: 14, fontWeight: '700', color: '#111' },
  resourceDesc: { fontSize: 12, color: '#888', marginTop: 2 },

  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  stepNumber: { width: 24, height: 24, borderRadius: 12, backgroundColor: C.navy, color: '#fff', textAlign: 'center', lineHeight: 24, fontSize: 12, fontWeight: '800', overflow: 'hidden' },
  stepText: { flex: 1, fontSize: 13, color: '#444', lineHeight: 19 },

  socialWorkCard: { backgroundColor: C.navyFaint, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: C.navy + '20' },
  swLabel: { fontSize: 12, fontWeight: '700', color: C.navy },
  swText: { fontSize: 13, color: C.slate, lineHeight: 18, marginTop: 2 },

  referralRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  referralChip: { backgroundColor: C.card, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: C.border },
  referralText: { fontSize: 12, fontWeight: '600', color: C.slate },
});
