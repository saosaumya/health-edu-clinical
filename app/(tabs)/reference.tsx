import { View, Text, ScrollView, Pressable, StyleSheet, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '@/constants/theme';

const references = [
  {
    category: 'Guidelines',
    items: [
      { title: 'USPSTF Screening Recommendations', desc: 'A and B grade preventive services recommendations', url: 'https://www.uspreventiveservicestaskforce.org/uspstf/recommendation-topics/uspstf-a-and-b-recommendations' },
      { title: 'ACOG Clinical Practice Guidelines', desc: 'OB/GYN practice bulletins and committee opinions', url: 'https://www.acog.org/clinical/clinical-guidance' },
      { title: 'CDC STI Treatment Guidelines', desc: '2021 STI screening and treatment protocols', url: 'https://www.cdc.gov/std/treatment-guidelines/default.htm' },
    ],
  },
  {
    category: 'Screening Tool Sources',
    items: [
      { title: 'HITS (IPV)', desc: 'Sherin et al., Family Medicine, 1998', url: '' },
      { title: 'EPDS (Perinatal Mood)', desc: 'Cox et al., British Journal of Psychiatry, 1987', url: '' },
      { title: 'Rotterdam Criteria (PCOS)', desc: 'ESHRE/ASRM Consensus Workshop, 2004', url: '' },
    ],
  },
  {
    category: 'Quick Reference',
    items: [
      { title: 'Social Work Consult Guide', desc: 'When and how to involve social work in clinical care', url: '' },
      { title: 'Trauma-Informed Care Principles', desc: 'SAMHSA framework for trauma-informed practice', url: 'https://www.samhsa.gov/trauma-violence' },
      { title: 'Mandatory Reporting by State', desc: 'State-specific reporting requirements for suspected abuse', url: '' },
    ],
  },
];

export default function ReferenceScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 24 }}>
      <Text style={styles.title}>Reference Library</Text>
      <Text style={styles.sub}>Guidelines, sources, and clinical references</Text>

      {references.map(section => (
        <View key={section.category}>
          <Text style={styles.sectionTitle}>{section.category}</Text>
          {section.items.map(item => (
            <Pressable
              key={item.title}
              onPress={() => item.url ? Linking.openURL(item.url) : null}
              style={styles.card}
            >
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.desc}</Text>
              </View>
              {item.url ? <Text style={styles.linkIcon}>↗</Text> : <Text style={styles.linkIcon}>📄</Text>}
            </Pressable>
          ))}
        </View>
      ))}

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          This app is an educational reference tool. Clinical decisions should always be made in consultation with supervising physicians and institutional protocols.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  title: { fontSize: 22, fontWeight: '800', color: '#111', paddingHorizontal: 20 },
  sub: { fontSize: 13, color: '#888', paddingHorizontal: 20, marginTop: 4, marginBottom: 16 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: C.muted, paddingHorizontal: 20, marginBottom: 8, marginTop: 12, letterSpacing: 0.5 },
  card: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, backgroundColor: C.card, borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: C.border, gap: 12 },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#111' },
  cardDesc: { fontSize: 12, color: '#888', marginTop: 2 },
  linkIcon: { fontSize: 16, color: '#ccc' },
  disclaimer: { marginHorizontal: 20, marginTop: 24, backgroundColor: C.amberFaint, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#FDE68A' },
  disclaimerText: { fontSize: 12, color: '#92400E', lineHeight: 18, textAlign: 'center' },
});
