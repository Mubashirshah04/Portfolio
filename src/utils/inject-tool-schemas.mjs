import fs from 'fs';
import path from 'path';

const toolsDir = './src/app/tools';
const directories = fs.readdirSync(toolsDir).filter(file => {
  const fullPath = path.join(toolsDir, file);
  return fs.statSync(fullPath).isDirectory();
});

console.log(`Found ${directories.length} tool directories. Starting schema injection...`);

let successCount = 0;
let skippedCount = 0;
let failedCount = 0;

for (const dir of directories) {
  const pagePath = path.join(toolsDir, dir, 'page.tsx');
  if (!fs.existsSync(pagePath)) {
    console.log(`[-] No page.tsx found in ${dir}`);
    continue;
  }

  let content = fs.readFileSync(pagePath, 'utf8');

  // Check if already injected
  if (content.includes('getToolSchema')) {
    console.log(`[~] Skipping ${dir} - already has schema`);
    skippedCount++;
    continue;
  }

  // Find the default export function
  const exportMatch = content.match(/export\s+default\s+function\s+(\w+)\s*\(([^)]*)\)\s*\{/);
  if (!exportMatch) {
    console.log(`[!] Could not find default export function in ${dir}/page.tsx`);
    failedCount++;
    continue;
  }

  const funcName = exportMatch[1];
  const funcParams = exportMatch[2];

  // Prepare imports to inject
  const importsToInject = `import { getToolSchema } from "@/utils/getToolSchema";\nimport JsonLd from "@/components/JsonLd";\n`;

  // Inject imports at the top
  let newContent = importsToInject + content;

  // Find the return statement inside the default export and replace it
  // Matches: return <ClientComponent />; or return (<ClientComponent />);
  const returnRegex = new RegExp(`export\\s+default\\s+function\\s+${funcName}\\s*\\(([^)]*)\\)\\s*\\{\\s*return\\s+([^;\\r\\n]+)(;)?\\s*\\}`);
  const returnMatch = newContent.match(returnRegex);

  if (returnMatch) {
    const fullMatch = returnMatch[0];
    const clientComponentCall = returnMatch[2].trim();

    const replacement = `export default function ${funcName}(${funcParams}) {
  const schemas = getToolSchema("${dir}");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      ${clientComponentCall}
    </>
  );
}`;

    newContent = newContent.replace(fullMatch, replacement);
    fs.writeFileSync(pagePath, newContent, 'utf8');
    console.log(`[+] Successfully injected schema into ${dir}/page.tsx`);
    successCount++;
  } else {
    // Try matching if the return statement is on a new line or bracketed
    const bracketedReturnRegex = new RegExp(`export\\s+default\\s+function\\s+${funcName}\\s*\\(([^)]*)\\)\\s*\\{\\s*return\\s*\\(\\s*([^)]+)\\s*\\)(;)?\\s*\\}`);
    const bracketedMatch = newContent.match(bracketedReturnRegex);
    
    if (bracketedMatch) {
      const fullMatch = bracketedMatch[0];
      const clientComponentCall = bracketedMatch[2].trim();

      const replacement = `export default function ${funcName}(${funcParams}) {
  const schemas = getToolSchema("${dir}");

  return (
    <>
      {schemas && schemas.map((schema, i) => (
        <JsonLd key={i} schema={schema} />
      ))}
      (${clientComponentCall})
    </>
  );
}`;

      newContent = newContent.replace(fullMatch, replacement);
      fs.writeFileSync(pagePath, newContent, 'utf8');
      console.log(`[+] Successfully injected schema (bracketed) into ${dir}/page.tsx`);
      successCount++;
    } else {
      console.log(`[!] Failed to match return pattern in ${dir}/page.tsx`);
      failedCount++;
    }
  }
}

console.log(`\nInjection Summary:
- Success: ${successCount}
- Skipped: ${skippedCount}
- Failed: ${failedCount}
`);
