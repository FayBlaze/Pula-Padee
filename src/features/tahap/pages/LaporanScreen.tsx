import { router } from 'expo-router';
import { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

type TaskItem = {
  id: string;
  title: string;
  desc: string;
  date: string;
  done: boolean;
};

type PhaseSection = {
  id: string;
  heading: string;
  items: TaskItem[];
};

const INITIAL_SECTIONS: PhaseSection[] = [
  {
    id: 'pratanam-1',
    heading: 'Fase Pratanam',
    items: [
      {
        id: '1',
        title: 'Penyemaian Benih',
        desc: 'Desc.',
        date: '12 Oktober 2026',
        done: false,
      },
      {
        id: '2',
        title: 'Penyemaian Benih',
        desc: 'Desc.',
        date: '12 Oktober 2026',
        done: false,
      },
    ],
  },
  {
    id: 'pratanam-2',
    heading: 'Fase Pratanam',
    items: [
      {
        id: '3',
        title: 'Penyemaian Benih',
        desc: 'Desc.',
        date: '12 Oktober 2026',
        done: false,
      },
      {
        id: '4',
        title: 'Penyemaian Benih',
        desc: 'Desc.',
        date: '12 Oktober 2026',
        done: false,
      },
    ],
  },
];

export default function LaporanScreen() {
  const [sections, setSections] = useState<PhaseSection[]>(INITIAL_SECTIONS);

  const toggleItem = (sectionId: string, itemId: string) => {
    setSections((prev) =>
      prev.map((section) =>
        section.id !== sectionId
          ? section
          : {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId ? { ...item, done: !item.done } : item
              ),
            }
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Laporan</Text>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {sections.map((section) => (
          <View key={section.id} style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>{section.heading}</Text>

            {section.items.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.85}
                style={styles.card}
                onPress={() => toggleItem(section.id, item.id)}
              >
                <View style={styles.cardTextGroup}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardDesc}>{item.desc}</Text>
                  <Text style={styles.cardDate}>{item.date}</Text>
                </View>

                <View
                  style={[
                    styles.checkbox,
                    item.done && styles.checkboxChecked,
                  ]}
                >
                  {item.done ? <Text style={styles.checkMark}>✓</Text> : null}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#637545',
  },
  header: {
    height: 60,
    backgroundColor: '#637545',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    position: 'absolute',
    left: 16,
    padding: 6,
  },
  backIcon: {
    color: '#2B351D',
    fontSize: 22,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#2B351D',
    fontSize: 20,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: '#EBEBD8',
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 36,
  },
  sectionBlock: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '600',
    color: '#2B351D',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#5B6E3E',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
    shadowRadius: 3,
    elevation: 3,
  },
  cardTextGroup: {
    flex: 1,
    paddingRight: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2813',
    marginBottom: 2,
  },
  cardDesc: {
    fontSize: 12,
    color: '#2B351D',
    marginBottom: 12,
  },
  cardDate: {
    fontSize: 11,
    color: '#2B351D',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    backgroundColor: '#EBEBD8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#455230',
    borderWidth: 1.5,
    borderColor: '#EBEBD8',
  },
  checkMark: {
    color: '#EBEBD8',
    fontSize: 14,
    fontWeight: '700',
  },
});
