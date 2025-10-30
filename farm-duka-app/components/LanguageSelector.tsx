import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage, Language } from '@/contexts/LanguageContext';

interface LanguageSelectorProps {
  visible: boolean;
  onClose: () => void;
}

export default function LanguageSelector({ visible, onClose }: LanguageSelectorProps) {
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageSelect = async (lang: Language) => {
    await setLanguage(lang);
    onClose();
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalContent}>
              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.title}>
                  {language === 'en' ? 'Select Language' : 'Chagua Lugha'}
                </Text>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Ionicons name="close" size={24} color="#666" />
                </TouchableOpacity>
              </View>

              <View style={styles.divider} />

              {/* English Option */}
              <TouchableOpacity
                style={[
                  styles.languageOption,
                  language === 'en' && styles.languageOptionActive,
                ]}
                onPress={() => handleLanguageSelect('en')}
              >
                <View style={styles.languageInfo}>
                  <View style={styles.flagContainer}>
                    <Text style={styles.flagEmoji}>🇬🇧</Text>
                  </View>
                  <View>
                    <Text style={styles.languageName}>English</Text>
                    <Text style={styles.languageNative}>English</Text>
                  </View>
                </View>
                {language === 'en' && (
                  <Ionicons name="checkmark-circle" size={24} color="#2D7A3E" />
                )}
              </TouchableOpacity>

              {/* Kiswahili Option */}
              <TouchableOpacity
                style={[
                  styles.languageOption,
                  language === 'sw' && styles.languageOptionActive,
                ]}
                onPress={() => handleLanguageSelect('sw')}
              >
                <View style={styles.languageInfo}>
                  <View style={styles.flagContainer}>
                    <Text style={styles.flagEmoji}>🇹🇿</Text>
                  </View>
                  <View>
                    <Text style={styles.languageName}>Kiswahili</Text>
                    <Text style={styles.languageNative}>Swahili</Text>
                  </View>
                </View>
                {language === 'sw' && (
                  <Ionicons name="checkmark-circle" size={24} color="#2D7A3E" />
                )}
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    maxWidth: 400,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 20,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  languageOptionActive: {
    backgroundColor: '#E8F5E9',
    borderColor: '#2D7A3E',
  },
  languageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  flagEmoji: {
    fontSize: 28,
  },
  languageName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  languageNative: {
    fontSize: 13,
    color: '#666',
  },
});
