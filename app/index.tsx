import { useRouter } from 'expo-router';
import { Button, View } from 'react-native';

export default function Home() {
  const router = useRouter();
  return (
    <View style={{ paddingTop: 130 }}>
      <Button title="Open A" onPress={() => router.push('/a?old=1')} />
    </View>
  );
}
