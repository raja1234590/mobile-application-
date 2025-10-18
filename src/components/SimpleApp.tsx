import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';

type Screen = 'home' | 'didYouKnow' | 'flashCard';

interface Card {
  id: string;
  title: string;
  content: string;
  type: 'didYouKnow' | 'flashCard';
}

export const SimpleApp: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [tinuVisible, setTinuVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock data
  const didYouKnowCards: Card[] = [
    {
      id: '1',
      title: 'Reading Benefits',
      content: 'Children who read for just 20 minutes a day are exposed to 1.8 million words per year, significantly boosting their vocabulary.',
      type: 'didYouKnow'
    },
    {
      id: '2',
      title: 'Sleep Importance',
      content: 'A consistent bedtime routine can improve your child\'s sleep quality by up to 40% and help with overall development.',
      type: 'didYouKnow'
    }
  ];

  const flashCards: Card[] = [
    {
      id: '1',
      title: 'Screen Time Recommendation',
      content: 'Children aged 2-5 should have no more than 1 hour of high-quality screen time per day.',
      type: 'flashCard'
    },
    {
      id: '2',
      title: 'Sleep Duration',
      content: 'A 3-year-old should get 10-13 hours of sleep per day, including naps, for optimal growth.',
      type: 'flashCard'
    }
  ];

  const handleAskTinu = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setTinuVisible(true);
    }, 1000);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      Alert.alert('Message Sent', `You asked: "${message}"`);
      setMessage('');
    }
  };

  const renderCard = (card: Card) => (
    <View key={card.id} style={styles.card}>
      <Text style={styles.cardTitle}>{card.title}</Text>
      <Text style={styles.cardContent}>{card.content}</Text>
    </View>
  );

  const renderScreen = () => {
    switch (currentScreen) {
      case 'didYouKnow':
        return (
          <View style={styles.screenContainer}>
            <View style={styles.header}>
              <Text style={styles.screenTitle}>Did You Know?</Text>
              <TouchableOpacity style={styles.tinuButton} onPress={handleAskTinu}>
                <Text style={styles.tinuButtonText}>Ask Tinu</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.content}>
              {didYouKnowCards.map(renderCard)}
            </ScrollView>
          </View>
        );
      case 'flashCard':
        return (
          <View style={styles.screenContainer}>
            <View style={styles.header}>
              <Text style={styles.screenTitle}>Flash Cards</Text>
              <TouchableOpacity style={styles.tinuButton} onPress={handleAskTinu}>
                <Text style={styles.tinuButtonText}>Ask Tinu</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.content}>
              {flashCards.map(renderCard)}
            </ScrollView>
          </View>
        );
      default:
        return (
          <View style={styles.homeContainer}>
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeTitle}>Welcome to TinyPal</Text>
              <Text style={styles.welcomeSubtitle}>
                Your AI-powered parenting companion
              </Text>
            </View>
            <View style={styles.featuresContainer}>
              <TouchableOpacity
                style={styles.featureButton}
                onPress={() => setCurrentScreen('didYouKnow')}
              >
                <Text style={styles.featureIcon}>💡</Text>
                <Text style={styles.featureTitle}>Did You Know?</Text>
                <Text style={styles.featureDescription}>
                  Discover amazing parenting facts and tips
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.featureButton}
                onPress={() => setCurrentScreen('flashCard')}
              >
                <Text style={styles.featureIcon}>🎴</Text>
                <Text style={styles.featureTitle}>Flash Cards</Text>
                <Text style={styles.featureDescription}>
                  Interactive learning cards for parents
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen !== 'home' && (
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => setCurrentScreen('home')}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {currentScreen === 'didYouKnow' ? 'Did You Know?' : 'Flash Cards'}
          </Text>
        </View>
      )}
      {renderScreen()}

      <Modal visible={tinuVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            <View style={styles.handle} />
            <View style={styles.tinuHeader}>
              <Text style={styles.tinuTitle}>Tinu Assistant</Text>
              <Text style={styles.tinuSubtitle}>Your AI parenting companion</Text>
            </View>
            <ScrollView style={styles.tinuContent}>
              <View style={styles.tinuCard}>
                <Text style={styles.tinuCardTitle}>Quick Tip</Text>
                <Text style={styles.tinuCardContent}>
                  Try asking your child open-ended questions to encourage deeper thinking and conversation.
                </Text>
              </View>
            </ScrollView>
            <View style={styles.chipsContainer}>
              <Text style={styles.chipsTitle}>Quick Options:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity style={styles.chip}>
                  <Text style={styles.chipText}>Reading tips</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.chip}>
                  <Text style={styles.chipText}>Learning activities</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.chip}>
                  <Text style={styles.chipText}>Behavior advice</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.textInput}
                  placeholder="Ask me anything..."
                  placeholderTextColor="#999"
                  value={message}
                  onChangeText={setMessage}
                  multiline
                />
                <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
                  <Text style={styles.sendButtonText}>Send</Text>
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={() => setTinuVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading Tinu...</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E9ECEF' },
  backButton: { paddingHorizontal: 8, paddingVertical: 4 },
  backButtonText: { fontSize: 16, color: '#007AFF', fontWeight: '500' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#2C3E50', marginLeft: 12 },
  homeContainer: { flex: 1, paddingHorizontal: 20, paddingVertical: 40 },
  welcomeSection: { alignItems: 'center', marginBottom: 60 },
  welcomeTitle: { fontSize: 32, fontWeight: 'bold', color: '#2C3E50', textAlign: 'center', marginBottom: 12 },
  welcomeSubtitle: { fontSize: 18, color: '#6C757D', textAlign: 'center', lineHeight: 24 },
  featuresContainer: { gap: 24 },
  featureButton: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4, borderWidth: 1, borderColor: '#F0F0F0' },
  featureIcon: { fontSize: 48, marginBottom: 16 },
  featureTitle: { fontSize: 20, fontWeight: 'bold', color: '#2C3E50', marginBottom: 8 },
  featureDescription: { fontSize: 16, color: '#6C757D', textAlign: 'center', lineHeight: 22 },
  screenContainer: { flex: 1 },
  screenTitle: { fontSize: 24, fontWeight: 'bold', color: '#2C3E50' },
  tinuButton: { backgroundColor: '#007AFF', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  tinuButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  content: { flex: 1, paddingHorizontal: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, marginVertical: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4, borderWidth: 1, borderColor: '#F0F0F0' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#2C3E50', marginBottom: 12 },
  cardContent: { fontSize: 16, color: '#34495E', lineHeight: 24 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'flex-end' },
  bottomSheet: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '80%', minHeight: '50%' },
  handle: { width: 40, height: 4, backgroundColor: '#E0E0E0', borderRadius: 2, alignSelf: 'center', marginTop: 8, marginBottom: 16 },
  tinuHeader: { paddingHorizontal: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#E9ECEF' },
  tinuTitle: { fontSize: 20, fontWeight: 'bold', color: '#2C3E50', marginBottom: 4 },
  tinuSubtitle: { fontSize: 14, color: '#6C757D' },
  tinuContent: { flex: 1, paddingHorizontal: 20, paddingVertical: 16 },
  tinuCard: { backgroundColor: '#F8F9FA', borderRadius: 12, padding: 16, marginBottom: 16 },
  tinuCardTitle: { fontSize: 16, fontWeight: 'bold', color: '#2C3E50', marginBottom: 8 },
  tinuCardContent: { fontSize: 14, color: '#34495E', lineHeight: 20 },
  chipsContainer: { paddingHorizontal: 20, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  chipsTitle: { fontSize: 16, fontWeight: '600', color: '#2C3E50', marginBottom: 12 },
  chip: { backgroundColor: '#F8F9FA', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, marginRight: 8, borderWidth: 1, borderColor: '#E9ECEF' },
  chipText: { fontSize: 14, color: '#495057', fontWeight: '500' },
  inputContainer: { paddingHorizontal: 20, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  inputWrapper: { flexDirection: 'row', alignItems: 'flex-end', backgroundColor: '#F8F9FA', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 8 },
  textInput: { flex: 1, fontSize: 16, color: '#2C3E50', maxHeight: 100, minHeight: 40, paddingVertical: 8 },
  sendButton: { backgroundColor: '#007AFF', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, marginLeft: 8 },
  sendButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  closeButton: { backgroundColor: '#6C757D', marginHorizontal: 20, marginBottom: 20, paddingVertical: 12, borderRadius: 8 },
  closeButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600', textAlign: 'center' },
  loadingOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.3)', justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 16, fontSize: 16, color: '#FFFFFF' }
});