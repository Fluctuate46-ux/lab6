import { StyleSheet, Text, View, Image, ScrollView, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const HOBBIES = ['Reading', 'Gaming', 'Basketball', 'Cooking', 'Drawing', 'Biking'];

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        {/* Step 7: status bar style */}
        <StatusBar barStyle="light-content" backgroundColor="#3a3a3a" />

        {/* HEADER: local image + name + course */}
        <View style={styles.header}>
          <Image source={require('./assets/profile.png')} style={styles.avatar} />
          <Text style={styles.name}>Carthetya</Text>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>

        {/* BODY: scrollable content */}
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.paragraph}>
            Hi! I am a third-year IT student who loves building mobile apps and
            learning new tools. I enjoy turning ideas into working projects.
          </Text>
          <Text style={styles.paragraph}>
            Outside of class, I practice coding, and debugging programs. My goal is to become a mobile developer.
          </Text>
          <Text style={styles.paragraph}>
            Right now I am learning React Native with Expo, MongoDB, and Git so I
            can build complete apps from the screen down to the database.
          </Text>

          <Text style={styles.sectionTitle}>Hobbies</Text>
          {HOBBIES.map((hobby) => (
            <View key={hobby} style={styles.hobbyRow}>
              <View style={styles.bullet} />
              <Text style={styles.hobbyText}>{hobby}</Text>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
          <View style={styles.onlineRow}>
            {/* Online images need an explicit width and height */}
            <Image
              source={{ uri: 'https://picsum.photos/id/237/200/200' }}
              style={styles.onlineImage}
            />
            <Text style={styles.caption}>(image loaded from a URL)</Text>
          </View>
        </ScrollView>

        {/* FOOTER: stays at the bottom */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Carthetya</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#3a3a3a',
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    backgroundColor: '#3a3a3a',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50, // half of width/height = circle
    borderWidth: 3,
    borderColor: '#ffffff',
    marginBottom: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  course: {
    fontSize: 14,
    color: '#cccccc',
    marginTop: 4,
  },
  body: {
    flex: 1, // takes all space between header and footer
    backgroundColor: '#f3f3f3',
  },
  bodyContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 12,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 21,
    color: '#444444',
    marginBottom: 8,
  },
  hobbyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#333333',
    marginRight: 10,
  },
  hobbyText: {
    fontSize: 14,
    color: '#444444',
  },
  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  onlineImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginRight: 12,
  },
  caption: {
    fontSize: 12,
    color: '#777777',
  },
  footer: {
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: '#3a3a3a',
  },
  footerText: {
    color: '#ffffff',
    fontSize: 13,
  },
});