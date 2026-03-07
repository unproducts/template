export const objectSerializer = <T>() => ({
  read: (v: string): T | null => {
    if (!v) return null;
    try {
      const parsed = JSON.parse(v);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  },
  write: (v: T | null): string => (v ? JSON.stringify(v) : ''),
});
