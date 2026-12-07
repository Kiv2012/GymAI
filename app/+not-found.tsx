import { router } from 'expo-router';

import { MessageScreen } from '@/components/ui';

export default function NotFound() {
  return (
    <MessageScreen
      title="Không tìm thấy"
      message="Trang bạn mở không tồn tại."
      actionLabel="Về trang chủ"
      onAction={() => router.replace('/')}
    />
  );
}
