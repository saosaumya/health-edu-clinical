import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/app-context';
import { C } from '@/constants/theme';
import conditions from '@/constants/conditions';

const categories = [...new Set(conditions.map(c => c.category))];

export default function ToolsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useApp();

  if (!user) return null;

  const roleLabel = user.role === 'medical-student' ? 'Medical Student'
    : user.role === 'pa-student' ? 'PA Student' : 'Clinician';

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 24 }}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Clinical Screening Tools</Text>
          <Text style={styles.greetingSub}>{roleLabel} · {user.specialty}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{user.completedScreenings.length} used</Text>
        </View>
      </View>

      {/* Quick stats */}
      <View style={styles.statsRow}>
        {[
          { value: conditions.length, label: 'Conditions', color: C.navy },
          { value: conditions.reduce((n, c) => n + c.screeningTool.questions.length, 0), label: 'Questions', color: C.teal },
          { value: user.savedTools.length, label: 'Saved', color: C.coral },
        ].map((s, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Conditions by category */}
      {categories.map(cat => (
        <View key={cat}>
          <Text style={styles.sectionTitle}>{cat}</Text>
          {conditions.filter(c => c.category === cat).map(cond => {
            const used = user.completedScreenings.includes(cond.id);
            const saved = user.savedTools.includes(cond.id);
            return (
              <Pressable
                key={cond.id}
                onPress={() => router.push(`/tool/${cond.id}`)}
                style={styles.conditionCard}
              >
                <Text style={styles.condIcon}>{cond.icon}</Text>
                <View style={styles.condInfo}>
                  <Text style={styles.condName}>{cond.name}</Text>
                  <Text style={styles.condTool}>{cond.screeningTool.name}</Text>
                  <Text style={styles.condPrev}>{cond.prevalence.split(';')[0]}</Text>
                </View>
                <View style={styles.condBadges}>
                  {saved && <Text style={styles.starBadge}>⭐</Text>}
                  {used && <Text style={styles.usedBadge}>✓</Text>}
                  <Text style={styles.condArrow}>→</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16 },
  greeting: { fontSize: 22, fontWeight: '800', color: '#111' },
  greetingSub: { fontSize: 13, color: '#888', marginTop: 2 },
  badge: { backgroundColor: C.navyFaint, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  badgeText: { fontSize: 13, fontWeight: '700', color: C.navy },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 8, marginBottom: 20 },
  statCard: { flex: 1, backgroundColor: C.card, borderRadius: 12, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: C.border },
  statValue: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 11, color: '#999', marginTop: 2 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: C.muted, paddingHorizontal: 20, marginBottom: 8, marginTop: 8, letterSpacing: 0.5 },
  conditionCard: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, backgroundColor: C.card, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: C.border, gap: 14 },
  condIcon: { fontSize: 30 },
  condInfo: { flex: 1 },
  condName: { fontSize: 15, fontWeight: '700', color: '#111' },
  condTool: { fontSize: 12, color: C.teal, fontWeight: '600', marginTop: 2 },
  condPrev: { fontSize: 11, color: '#999', marginTop: 2 },
  condBadges: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  starBadge: { fontSize: 14 },
  usedBadge: { fontSize: 12, color: C.green, fontWeight: '800', backgroundColor: C.greenFaint, borderRadius: 10, width: 20, height: 20, textAlign: 'center', lineHeight: 20 },
  condArrow: { fontSize: 16, color: '#ccc' },
});
