// Lets Node's built-in test runner load the app's TypeScript modules as-is:
// resolves the "@/..." path alias and extensionless relative imports the same
// way the Next.js bundler does. Node strips the TypeScript types natively.
import { existsSync, statSync } from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const candidateSuffixes = ['.ts', '.mjs', '.js', '/index.ts'];

function findModuleFile(basePath) {
  if (existsSync(basePath) && statSync(basePath).isFile()) return basePath;
  const suffix = candidateSuffixes.find((candidate) => existsSync(basePath + candidate));
  return suffix ? basePath + suffix : null;
}

function basePathFor(specifier, parentURL) {
  if (specifier.startsWith('@/')) return path.join(projectRoot, specifier.slice(2));
  const isRelative = specifier.startsWith('./') || specifier.startsWith('../');
  if (isRelative && parentURL?.startsWith('file:')) {
    return path.resolve(path.dirname(fileURLToPath(parentURL)), specifier);
  }
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    const basePath = basePathFor(specifier, context.parentURL);
    const file = basePath ? findModuleFile(basePath) : null;
    const resolved = nextResolve(file ? pathToFileURL(file).href : specifier, context);
    // The app's TypeScript is ESM; say so instead of letting Node guess.
    return resolved.url.endsWith('.ts') ? { ...resolved, format: 'module-typescript' } : resolved;
  },
});
