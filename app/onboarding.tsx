import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/app-context';
import { C } from '@/constants/theme';

const roles = [
  { id: 'medical-student' as const, label: 'Medical Student', icon: '🎓', desc: 'MD/DO student on clinical rotations' },
  { id: 'pa-student' as const, label: 'PA Student', icon: '📚', desc: 'Physician assistant student' },
  { id: 'clinician' as const, label: 'Clinician', icon: '👩‍⚕️', desc: 'Practicing physician, PA, NP, or midwife' },
];

const specialties = [
  'Family Medicine', 'Internal Medicine', 'OB/GYN',
  'Pediatrics', 'Emergency Medicine', 'Psychiatry',
  'Surgery', 'Other',
];

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<typeof roles[number]['id'] | null>(null);
  const [specialty, setSpecialty] = useState('');

  function handleFinish() {
    if (!role) return;
    completeOnboarding(role, specialty);
    router.replace('/(tabs)');
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: insets.top + 20, paddingBottom: insets.bottom + 40 }}>
      {/* Progress */}
      <View style={styles.progressRow}>
        {[0, 1].map(i => (
          <View key={i} style={[styles.progressDot, i <= step && styles.progressDotActive]} />
        ))}
      </View>

      {step === 0 && (
        <View style={styles.stepContent}>
          <Text style={styles.stepTitle}>What's your role?</Text>
          <Text style={styles.stepSub}>This helps us tailor the tools to your workflow.</Text>
          {roles.map(r => (
            <Pressable
              key={r.id}
              onPress={() => setRole(r.id)}
              style={[styles.roleCard, role === r.id && styles.roleCardSelected]}
            >
              <Text style={styles.roleIcon}>{r.icon}</Text>
              <View style={styles.roleInfo}>
                <Text style={[styles.roleLabel, role === r.id && styles.roleLabelSelected]}>{r.label}</Text>
                <Text style={styles.roleDesc}>{r.desc}</Text>
              </View>
              {role === r.id && <Text style={styles.checkmark}>✓</Text>}
            </Pressable>
          ))}
          <Pressable
            onPress={() => role && setStep(1)}
            style={[styles.nextButton, !role && styles.nextButtonDisabled]}
            disabled={!role}
          >
            <Text style={styles.nextButtonText}>Continue →</Text>
          </Pressable>
        </View>
      )}

      {step === 1 && (
        <View style={styles.stepContent}>
          <Text style={styles.stepTitle}>Your specialty area</Text>
          <Text style={styles.stepSub}>Select your primary clinical interest.</Text>
          <View style={styles.chipGrid}>
            {specialties.map(s => (
              <Pressable
                key={s}
                onPress={() => setSpecialty(s)}
                style={[styles.chip, specialty === s && styles.chipSelected]}
              >
                <Text style={[styles.chipText, specialty === s && styles.chipTextSelected]}>{s}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable
            onPress={handleFinish}
            style={[styles.nextButton, !specialty && styles.nextButtonDisabled]}
            disabled={!specialty}
          >
            <Text style={styles.nextButtonText}>Start Using Tools →</Text>
          </Pressable>
          <Pressable onPress={() => setStep(0)} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  progressRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 24 },
  progressDot: { width: 32, height: 4, borderRadius: 2, backgroundColor: '#E2E8F0' },
  progressDotActive: { backgroundColor: C.navy },
  stepContent: { paddingHorizontal: 24 },
  stepTitle: { fontSize: 26, fontWeight: '800', color: '#111', marginBottom: 6 },
  stepSub: { fontSize: 14, color: '#888', marginBottom: 24 },
  roleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 14, padding: 18, marginBottom: 12, borderWidth: 2, borderColor: C.border, gap: 14 },
  roleCardSelected: { borderColor: C.navy, backgroundColor: C.navyFaint },
  roleIcon: { fontSize: 32 },
  roleInfo: { flex: 1 },
  roleLabel: { fontSize: 16, fontWeight: '700', color: '#111' },
  roleLabelSelected: { color: C.navy },
  roleDesc: { fontSize: 13, color: '#888', marginTop: 2 },
  checkmark: { fontSize: 18, fontWeight: '700', color: C.navy },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 32 },
  chip: { backgroundColor: C.card, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, borderWidth: 1.5, borderColor: C.border },
  chipSelected: { borderColor: C.navy, backgroundColor: C.navyFaint },
  chipText: { fontSize: 14, fontWeight: '600', color: '#555' },
  chipTextSelected: { color: C.navy },
  nextButton: { backgroundColor: C.navy, borderRadius: 28, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  nextButtonDisabled: { opacity: 0.4 },
  nextButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  backButton: { alignItems: 'center', paddingVertical: 14 },
  backText: { fontSize: 14, color: '#888' },
});
