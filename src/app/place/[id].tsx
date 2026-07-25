import { useLocalSearchParams } from 'expo-router';

import { PlaceDetailScreen } from '@/screens';

export default function PlaceRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <PlaceDetailScreen placeId={id} />;
}
