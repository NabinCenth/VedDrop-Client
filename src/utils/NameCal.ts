export type FileNameDetails = {
  iconName: string;
};

const iconByExtension: Record<string, string> = {
  pdf: "FileText",
  doc: "FileText",
  docx: "FileText",
  rtf: "FileText",
  txt: "FileText",
  png: "FileImage",
  jpg: "FileImage",
  jpeg: "FileImage",
  gif: "FileImage",
  webp: "FileImage",
  svg: "FileImage",
  mp3: "FileAudio",
  wav: "FileAudio",
  ogg: "FileAudio",
  mp4: "FileVideo",
  mov: "FileVideo",
  webm: "FileVideo",
  zip: "FileArchive",
  rar: "FileArchive",
  "7z": "FileArchive",
  tar: "FileArchive",
  gz: "FileArchive",
  js: "FileCode",
  jsx: "FileCode",
  ts: "FileCode",
  tsx: "FileCode",
  html: "FileCode",
  css: "FileCode",
  json: "FileCode",
  csv: "FileSpreadsheet",
  xls: "FileSpreadsheet",
  xlsx: "FileSpreadsheet",
};

function FileNameCal(fileName: string): FileNameDetails {
  const lastDotIndex = fileName.lastIndexOf(".");
  const extension =
    lastDotIndex > 0 && lastDotIndex < fileName.length - 1
      ? fileName.slice(lastDotIndex + 1).toLowerCase()
      : "";

  return {
    iconName: iconByExtension[extension] ?? "File",
  };
}

export default FileNameCal;