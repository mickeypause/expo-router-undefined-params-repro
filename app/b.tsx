import { useRouter } from 'expo-router';
import { Button, View } from 'react-native';

export default function B() {
  const router = useRouter();
  return (
    <View style={{ paddingTop: 130 }}>
      <Button title="Return to A" onPress={() => router.dismissTo('/a?fresh=2')} />
    </View>
  );
}
