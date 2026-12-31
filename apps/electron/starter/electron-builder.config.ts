import { appInfo } from '@konjir/starter-core/app-info';
import type { Configuration } from 'electron-builder';

/** Makes an installable package for the operating system it runs on, unsigned. See the README before releasing one. */
export default {
  appId: appInfo.id,
  productName: appInfo.name,
  directories: { output: 'release', buildResources: 'build' },
  // electron-vite has already built everything the app runs into out/. electron-builder would
  // also copy in whatever package.json lists under "dependencies", which is why this app lists
  // all it uses under "devDependencies": the package then holds out/ and no node_modules.
  files: ['out/**', 'package.json'],
  // Package the Electron that was installed and tested, instead of downloading it again.
  electronDist: 'node_modules/electron/dist',
  // There are no native modules: SQLite is the one built into Electron's Node.
  npmRebuild: false,
  publish: null,
  mac: {
    target: 'dmg',
    category: 'public.app-category.productivity',
    // No certificate. "-" asks for an ad-hoc signature, without which an Apple-silicon Mac won't start an app at all.
    identity: '-',
    hardenedRuntime: false,
  },
  win: { target: 'nsis' },
  // On Linux the program is otherwise named after this package, and a scope's "@" can't be in a file's name.
  linux: { target: 'AppImage', category: 'Utility', executableName: appInfo.id.split('.').at(-1) ?? 'app' },
} satisfies Configuration;
