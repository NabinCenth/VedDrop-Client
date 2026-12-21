export default function GetFileName(header: string | null):string | null{
  const match = header?.match(
    /(?:^|;)\s*filename\s*=\s*(?:"((?:\\.|[^"\\])*)"|([^;]*))/i
  );
  if (!match) return null;


  return match[1]?.replace(/\\(.)/g, "$1") ?? match[2].trim();
}