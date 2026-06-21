import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/app-context';
import { C } from '@/constants/theme';
import conditions from '@/constants/conditions';

export default function SavedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useApp();

  if (!user) return null;

  const saved = conditions.filter(c => user.savedTools.includes(c.id));

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 24 }}>
      <Text style={styles.title}>Saved Tools</Text>
      <Text style={styles.sub}>Quick access to your bookmarked screening tools</Text>

      {saved.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>⭐</Text>
          <Text style={styles.emptyTitle}>No saved tools yet</Text>
          <Text style={styles.emptySub}>Tap the star icon on any screening tool to save it here for quick access.</Text>
        </View>
      ) : (
        saved.map(cond => (
          <Pressable
            key={cond.id}
            onPress={() => router.push(`/tool/${cond.id}`)}
            style={styles.card}
          >
            <Text style={styles.cardIcon}>{cond.icon}</Text>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{cond.name}</Text>
              <Text style={styles.cardTool}>{cond.screeningTool.name}</Text>
            </View>
            <Text style={styles.cardArrow}>→</Text>
          </Pressable>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  title: { fontSize: 22, fontWeight: '800', color: '#111', paddingHorizontal: 20 },
  sub: { fontSize: 13, color: '#888', paddingHorizontal: 20, marginTop: 4, marginBottom: 20 },
  empty: { alignItems: 'center', paddingVertical: 60, paddingHorizontal: 40 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#888' },
  emptySub: { fontSize: 14, color: '#bbb', textAlign: 'center', marginTop: 8, lineHeight: 20 },
  card: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, backgroundColor: C.card, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: C.border, gap: 14 },
  cardIcon: { fontSize: 28 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 15, fontWeight: '700', color: '#111' },
  cardTool: { fontSize: 12, color: C.teal, fontWeight: '600', marginTop: 2 },
  cardArrow: { fontSize: 16, color: '#ccc' },
});
