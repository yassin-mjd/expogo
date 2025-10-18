import React from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Share,
  Linking,
} from 'react-native';

export default function App() {
 
  const logoSource = require('./assets/emsi_logo.png'); // Logo EMSI
  const photoSource = require('./assets/profile_photo.jpg'); // Photo de profil

  const student = {
    name: 'Yassine Majdoul',
    university: 'Emsi',
    program: 'Ingénieur informatique',
    id: 'STU2025-00123',
    email: 'yassinmjd57@gmail.com',
    validUntil: '31/08/2026',
    linkedin: 'https://www.linkedin.com/in/yassinemajdoul', 
  };

  const onShare = async () => {
    try {
      await Share.share({
        message: `${student.name} — ${student.program}\nID: ${student.id}\n${student.university}`,
      });
    } catch (error) {
      // ignore
    }
  };

  const openLinkedIn = async () => {
    const url = student.linkedin;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) await Linking.openURL(url);
    } catch (err) {
      // ignore
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Image source={logoSource} style={styles.logo} resizeMode="contain" />
          <Text style={styles.university}>{student.university}</Text>
        </View>

        <View style={styles.body}>
          <Image source={photoSource} style={styles.photo} />
          <View style={styles.info}>
            <Text style={styles.name}>{student.name}</Text>
            <Text style={styles.program}>{student.program}</Text>
            <Text style={styles.id}>ID: {student.id}</Text>
            <Text style={styles.email}>{student.email}</Text>
            <Text style={styles.valid}>Valide jusqu'au {student.validUntil}</Text>

            <TouchableOpacity style={styles.linkedInRow} onPress={openLinkedIn}>
              <View style={styles.inBadge}>
                <Text style={styles.inText}>in</Text>
              </View>
              <Text style={styles.linkedinText}>Voir le profil LinkedIn</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.qrPlaceholder}>
            <Text style={styles.qrText}>QR</Text>
          </View>
          <TouchableOpacity style={styles.button} onPress={onShare}>
            <Text style={styles.buttonText}>Partager la carte</Text>
          </TouchableOpacity>
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#eef9f3',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    width: 100,
    height: 100,
    marginRight: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  university: {
    fontSize: 16,
    fontWeight: '700',
    color: '#116530', // vert établissement
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photo: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#ddd',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0b3d2b',
    marginBottom: 4,
  },
  program: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 6,
  },
  id: {
    fontSize: 13,
    color: '#6b7280',
  },
  email: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
  valid: {
    marginTop: 6,
    fontSize: 12,
    color: '#9ca3af',
  },
  linkedInRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inBadge: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#0A66C2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  inText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  linkedinText: {
    color: '#0A66C2',
    fontWeight: '600',
  },
  footer: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qrPlaceholder: {
    width: 84,
    height: 84,
    backgroundColor: '#111827',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrText: {
    color: '#fff',
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#13814a', // bouton vert
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
