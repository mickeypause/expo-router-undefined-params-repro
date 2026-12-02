import { useLocalSearchParams, useRouter } from 'expo-router';
import { version } from 'expo-router/package.json';
import { Button, Text, View } from 'react-native';

export default function A() {
  const router = useRouter();
  const { old, fresh } = useLocalSearchParams<{ old?: string; fresh?: string }>();
  return (
    <View style={{ paddingTop: 130 }}>
      <Text>expo-router {version}</Text>
      <Text>old: {String(old)}</Text>
      <Text>fresh: {String(fresh)}</Text>
      <Button title="Clear old" onPress={() => router.setParams({ old: undefined })} />
      <Button title="Open B" onPress={() => router.push('/b')} />
    </View>
  );
}
