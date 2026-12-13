export type ToastTone = 'info' | 'success' | 'error';

export function showToast(message: string, tone: ToastTone = 'info'): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('bibhu:toast', {
      detail: { message, tone },
    })
  );
}
