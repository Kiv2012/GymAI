import { MessageScreen } from './MessageScreen';

export type ErrorFallbackProps = {
  error: Error;
  retry: () => void | Promise<void>;
};

/** Màn hình khi một route ném lỗi lúc render. Không hiển thị chi tiết lỗi cho người dùng. */
export function ErrorFallback({ retry }: ErrorFallbackProps) {
  return (
    <MessageScreen
      title="Đã có lỗi xảy ra"
      message="Màn hình này gặp sự cố. Hãy thử lại."
      actionLabel="Thử lại"
      onAction={() => void retry()}
    />
  );
}
