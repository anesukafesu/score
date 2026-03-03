import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [statusText, setStatusText] = useState("Stopped");

  const AUDIO_URL =
    "https://szbsomckhoerrlxvppsn.supabase.co/storage/v1/object/public/music/Sonata%20No.%2014%20Moonlight%20-%20Op.%2027,%20No.%202,%201st%20movement.mp3";

  const loadAudio = async () => {
    try {
      const { sound: playbackObject } = await Audio.Sound.createAsync(
        {
          uri: AUDIO_URL,
        },
        { shouldPlay: false },
        onPlaybackStatusUpdate,
      );

      setSound(playbackObject);
    } catch (e) {
      console.log("Error playing audio:", e);
    }
  };

  // Playback status handler
  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isPlaying) {
      setStatusText(`Playing: ${Math.floor(status.positionMillis / 1000)}s`);
    } else if (status.didJustFinish) {
      setStatusText("Finished");
      setIsPlaying(false);
    } else {
      setStatusText("Paused");
    }
  };

  const togglePlayPause = async () => {
    if (!sound) return;

    if (isPlaying) {
      await sound.pauseAsync();
      setIsPlaying(false);
    } else {
      await sound.playAsync();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    loadAudio();
    return () => {
      sound?.unloadAsync();
    };
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text>{statusText}</Text>
        <TouchableOpacity onPress={togglePlayPause}>
          <Ionicons name={isPlaying ? "pause" : "play"} size={32}></Ionicons>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
