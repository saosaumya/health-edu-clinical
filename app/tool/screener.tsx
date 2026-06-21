import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/app-context';
import { C } from '@/constants/theme';
import conditions from '@/constants/conditions';

export default function ScreenerScreen() {
  const { conditionId } = useLocalSearchParams<{ conditionId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { markScreeningUsed } = useApp();

  const cond = conditions.find(c => c.id === conditionId);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!cond) return null;

  const questions = cond.screeningTool.questions;
  const allAnswered = Object.keys(answers).length === questions.length;

  function handleSelect(qId: number, optIdx: number) {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qId]: optIdx }));
  }

  function handleSubmit() {
    setSubmitted(true);
    markScreeningUsed(cond.id);
  }

  const totalScore = Object.values(answers).reduce((sum, v) => sum + v, 0);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>
        <View style={styles.topBarCenter}>
          <Text style={styles.topBarTitle}>{cond.screeningTool.name}</Text>
        </View>
        <Text style={styles.qCount}>
          {Object.keys(answers).length}/{questions.length}
        </Text>
      </View>

      <ScrollView style={styles.scrollArea} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={true}>
        {/* Questions */}
        {questions.map((q, qi) => (
          <View key={q.id} style={styles.questionCard}>
            <Text style={styles.questionNumber}>Q{qi + 1}</Text>
            <Text style={styles.questionText}>{q.text}</Text>
            {q.options.map((opt, oi) => {
              const isSelected = answers[q.id] === oi;
              return (
                <Pressable
                  key={oi}
                  onPress={() => handleSelect(q.id, oi)}
                  style={[styles.optionButton, isSelected && styles.optionSelected]}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{opt}</Text>
                  {isSelected && <Text style={styles.optionCheck}>✓</Text>}
                </Pressable>
              );
            })}
          </View>
        ))}

        {/* Results */}
        {submitted && (
          <View style={styles.resultsCard}>
            <Text style={styles.resultsTitle}>Results</Text>
            <Text style={styles.scoreText}>Total Score: {totalScore}</Text>
            <View style={styles.interpSection}>
              {cond.screeningTool.interpretation.map((interp, i) => (
                <View key={i} style={styles.interpRow}>
                  <Text style={styles.interpRange}>{interp.range}</Text>
                  <Text style={styles.interpMeaning}>{interp.meaning}</Text>
                </View>
              ))}
            </View>
            <View style={styles.nextStepsBox}>
              <Text style={styles.nextStepsTitle}>Suggested Next Steps</Text>
              {cond.nextSteps.immediate.slice(0, 3).map((step, i) => (
                <Text key={i} style={styles.nextStepText}>• {step}</Text>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 12 }]}>
        {!submitted ? (
          <Pressable
            onPress={handleSubmit}
            style={[styles.submitButton, !allAnswered && styles.submitDisabled]}
            disabled={!allAnswered}
          >
            <Text style={styles.submitText}>
              {allAnswered ? 'Score & Interpret' : `Answer all ${questions.length} questions`}
            </Text>
          </Pressable>
        ) : (
          <View style={styles.doneRow}>
            <Pressable onPress={() => router.back()} style={styles.doneButton}>
              <Text style={styles.doneText}>Back to Tool →</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, gap: 12, backgroundColor: C.card, borderBottomWidth: 1, borderBottomColor: C.border },
  closeText: { fontSize: 20, color: '#999' },
  topBarCenter: { flex: 1 },
  topBarTitle: { fontSize: 15, fontWeight: '700', color: '#111' },
  qCount: { fontSize: 12, fontWeight: '600', color: C.muted },
  scrollArea: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 20 },

  questionCard: { backgroundColor: C.card, borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: C.border },
  questionNumber: { fontSize: 11, fontWeight: '800', color: C.teal, letterSpacing: 0.5, marginBottom: 6 },
  questionText: { fontSize: 15, fontWeight: '600', color: '#111', lineHeight: 22, marginBottom: 14 },
  optionButton: { backgroundColor: '#F8FAFC', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 13, marginBottom: 8, borderWidth: 1.5, borderColor: C.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  optionSelected: { borderColor: C.navy, backgroundColor: C.navyFaint },
  optionText: { fontSize: 14, color: '#555', flex: 1 },
  optionTextSelected: { color: C.navy, fontWeight: '600' },
  optionCheck: { fontSize: 14, fontWeight: '700', color: C.navy },

  resultsCard: { backgroundColor: C.card, borderRadius: 16, padding: 20, borderWidth: 2, borderColor: C.teal },
  resultsTitle: { fontSize: 18, fontWeight: '800', color: '#111', marginBottom: 8 },
  scoreText: { fontSize: 24, fontWeight: '800', color: C.navy, marginBottom: 14 },
  interpSection: { marginBottom: 16 },
  interpRow: { flexDirection: 'row', marginBottom: 6, gap: 10 },
  interpRange: { fontSize: 12, fontWeight: '700', color: C.navy, minWidth: 80 },
  interpMeaning: { fontSize: 12, color: '#555', flex: 1, lineHeight: 17 },

  nextStepsBox: { backgroundColor: C.tealFaint, borderRadius: 12, padding: 14 },
  nextStepsTitle: { fontSize: 13, fontWeight: '700', color: C.tealDark, marginBottom: 6 },
  nextStepText: { fontSize: 12, color: C.tealDark, lineHeight: 18 },

  bottomBar: { paddingHorizontal: 20, paddingTop: 12, backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.border },
  submitButton: { backgroundColor: C.navy, borderRadius: 28, paddingVertical: 16, alignItems: 'center' },
  submitDisabled: { opacity: 0.4 },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  doneRow: {},
  doneButton: { backgroundColor: C.teal, borderRadius: 28, paddingVertical: 16, alignItems: 'center' },
  doneText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
