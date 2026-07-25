import { useLocalSearchParams } from 'expo-router';

import { DemandReportScreen } from '@/screens';

export default function ReportRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <DemandReportScreen reportId={id} />;
}
