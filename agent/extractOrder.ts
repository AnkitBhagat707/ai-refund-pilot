export function extractOrderId(message: string): string | null {
  const match = message.match(/ORD-\d{4}/i);

  if (!match) {
    return null;
  }

  return match[0].toUpperCase();
}