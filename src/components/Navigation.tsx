import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from "react-native";
import { DidYouKnowScreen } from "../screens/DidYouKnowScreen";
import { FlashCardScreen } from "../screens/FlashCardScreen";

type Screen = "home" | "didYouKnow" | "flashCard";

export const Navigation: React.FC = () => {
  const [currentScreen, setCurrentScreen] = React.useState<Screen>("home");

  const renderScreen = () => {
    switch (currentScreen) {
      case "didYouKnow":
        return <DidYouKnowScreen />;
      case "flashCard":
        return <FlashCardScreen />;
      default:
        return (
          <View style={styles.homeContainer}>
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeTitle}>Welcome to TinyPal</Text>
              <Text style={styles.welcomeSubtitle}>Your AI-powered parenting companion</Text>
            </View>
            <View style={styles.featuresContainer}>
              <TouchableOpacity
                style={styles.featureButton}
                onPress={() => setCurrentScreen("didYouKnow")}
              >
                <Text style={styles.featureIcon}>Ì≤°</Text>
                <Text style={styles.featureTitle}>Did You Know?</Text>
                <Text style={styles.featureDescription}>Discover amazing parenting facts and tips</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.featureButton}
                onPress={() => setCurrentScreen("flashCard")}
              >
                <Text style={styles.featureIcon}>Ìæ¥</Text>
                <Text style={styles.featureTitle}>Flash Cards</Text>
                <Text style={styles.featureDescription}>Interactive learning cards for parents</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen !== "home" && (
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => setCurrentScreen("home")}>
            <Text style={styles.backButtonText}>‚Üê Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {currentScreen === "didYouKnow" ? "Did You Know?" : "Flash Cards"}
          </Text>
        </View>
      )}
      {renderScreen()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 12, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#E9ECEF" },
  backButton: { paddingHorizontal: 8, paddingVertical: 4 },
  backButtonText: { fontSize: 16, color: "#007AFF", fontWeight: "500" },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#2C3E50", marginLeft: 12 },
  homeContainer: { flex: 1, paddingHorizontal: 20, paddingVertical: 40 },
  welcomeSection: { alignItems: "center", marginBottom: 60 },
  welcomeTitle: { fontSize: 32, fontWeight: "bold", color: "#2C3E50", textAlign: "center", marginBottom: 12 },
  welcomeSubtitle: { fontSize: 18, color: "#6C757D", textAlign: "center", lineHeight: 24 },
  featuresContainer: { gap: 24 },
  featureButton: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 24, alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4, borderWidth: 1, borderColor: "#F0F0F0" },
  featureIcon: { fontSize: 48, marginBottom: 16 },
  featureTitle: { fontSize: 20, fontWeight: "bold", color: "#2C3E50", marginBottom: 8 },
  featureDescription: { fontSize: 16, color: "#6C757D", textAlign: "center", lineHeight: 22 }
});
