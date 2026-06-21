import { useEffect } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/app-context';
import { C } from '@/constants/theme';

export default function LandingScreen() {
  const { user } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (user?.onboarded) {
      router.replace('/(tabs)');
    }
  }, [user]);

  if (user?.onboarded) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: insets.top + 40, paddingBottom: insets.bottom + 40 }}>
      <View style={styles.hero}>
        <Text style={styles.heroIcon}>🩺</Text>
        <Text style={styles.heroTitle}>Health EDU{'\n'}Clinical</Text>
        <Text style={styles.heroSub}>
          Evidence-based screening tools for under-diagnosed conditions in women's health
        </Text>
      </View>

      <View style={styles.features}>
        {[
          { icon: '📋', title: 'Validated Screeners', desc: 'HITS, EPDS, Rotterdam criteria, and more — right at the point of care' },
          { icon: '💬', title: 'Conversation Guides', desc: 'Destigmatizing language and trauma-informed approaches for sensitive topics' },
          { icon: '📝', title: 'Documentation Templates', desc: 'Dot phrases, problem list entries, and AVS templates ready to use' },
          { icon: '🤝', title: 'Next Steps & Referrals', desc: 'When to consult social work, what resources to give patients, and how to follow up' },
        ].map(f => (
          <View key={f.title} style={styles.featureCard}>
            <Text style={styles.featureIcon}>{f.icon}</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>{f.title}</Text>
              <Text style={styles.featureDesc}>{f.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.audience}>
        <Text style={styles.audienceTitle}>Built for</Text>
        <View style={styles.audienceRow}>
          {['Medical Students', 'PA Students', 'Clinicians'].map(role => (
            <View key={role} style={styles.audienceChip}>
              <Text style={styles.audienceChipText}>{role}</Text>
            </View>
          ))}
        </View>
      </View>

      <Pressable onPress={() => router.push('/onboarding')} style={styles.ctaButton}>
        <Text style={styles.ctaText}>Get Started →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  hero: { alignItems: 'center', paddingHorizontal: 24, marginBottom: 32 },
  heroIcon: { fontSize: 56, marginBottom: 16 },
  heroTitle: { fontSize: 32, fontWeight: '800', color: C.navy, textAlign: 'center', lineHeight: 38 },
  heroSub: { fontSize: 15, color: C.slate, textAlign: 'center', marginTop: 12, lineHeight: 22, paddingHorizontal: 20 },
  features: { paddingHorizontal: 20, gap: 12, marginBottom: 32 },
  featureCard: { flexDirection: 'row', backgroundColor: C.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: C.border, gap: 14 },
  featureIcon: { fontSize: 28 },
  featureText: { flex: 1 },
  featureTitle: { fontSize: 15, fontWeight: '700', color: '#111', marginBottom: 2 },
  featureDesc: { fontSize: 13, color: '#666', lineHeight: 18 },
  audience: { paddingHorizontal: 20, marginBottom: 32 },
  audienceTitle: { fontSize: 14, fontWeight: '700', color: C.muted, textAlign: 'center', marginBottom: 10 },
  audienceRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, flexWrap: 'wrap' },
  audienceChip: { backgroundColor: C.navyFaint, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: C.navy + '20' },
  audienceChipText: { fontSize: 13, fontWeight: '600', color: C.navy },
  ctaButton: { marginHorizontal: 20, backgroundColor: C.navy, borderRadius: 28, paddingVertical: 18, alignItems: 'center' },
  ctaText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});
