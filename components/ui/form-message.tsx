export function FormMessage({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm text-rose-300">{message}</p>;
}
