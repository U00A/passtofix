
const validateFolder = (folder: string): boolean => {
  // Allow only alphanumeric, underscores, and hyphens.
  const folderRegex = /^[a-zA-Z0-9_-]+$/;
  return folderRegex.test(folder);
};

const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
const allowedMimeTypes: Record<string, string[]> = {
  'jpg': ['image/jpeg', 'image/jpg'],
  'jpeg': ['image/jpeg', 'image/jpg'],
  'png': ['image/png'],
  'webp': ['image/webp'],
  'gif': ['image/gif'],
};

const validateFile = (filename: string, mimeType: string) => {
  const ext = filename.split(".").pop()?.toLowerCase();

  if (!ext || !allowedExtensions.includes(ext)) {
    return { valid: false, error: "Invalid file extension" };
  }

  const validMimes = allowedMimeTypes[ext];
  if (!validMimes || !validMimes.includes(mimeType)) {
     return { valid: false, error: `MIME type ${mimeType} does not match extension .${ext}` };
  }

  return { valid: true };
};

// Test Cases
const testCases = [
  // Folder Tests
  { name: "Safe folder", fn: () => validateFolder("profile-pics"), expected: true },
  { name: "Folder with spaces", fn: () => validateFolder("profile pics"), expected: false },
  { name: "Folder traversal", fn: () => validateFolder("../etc"), expected: false },
  { name: "Folder absolute path", fn: () => validateFolder("/etc"), expected: false },
  { name: "Folder with special chars", fn: () => validateFolder("misc$"), expected: false },

  // File Tests
  { name: "Valid JPG", fn: () => validateFile("test.jpg", "image/jpeg").valid, expected: true },
  { name: "Valid PNG", fn: () => validateFile("image.png", "image/png").valid, expected: true },
  { name: "Invalid Ext", fn: () => validateFile("script.sh", "text/x-sh").valid, expected: false },
  { name: "Ext Mismatch", fn: () => validateFile("test.jpg", "image/png").valid, expected: false },
  { name: "Spoofed Mime", fn: () => validateFile("exploit.html", "image/jpeg").valid, expected: false },
];

console.log("🛡️ Running Upload Security Verification...");
let passed = 0;
testCases.forEach(test => {
  const result = test.fn();
  if (result === test.expected) {
    console.log(`✅ ${test.name}`);
    passed++;
  } else {
    console.error(`❌ ${test.name}: Expected ${test.expected}, got ${result}`);
  }
});

if (passed === testCases.length) {
  console.log("🛡️ All security checks passed!");
} else {
  console.error("❌ Some security checks failed.");
  throw new Error("Security verification failed");
}
