import { vi } from 'vitest';
import type { HashAdapter } from '../../../../../shared/domain/adapters/hash-adapter.js';

export const makeHashAdapterStub = () =>
  ({
    hash: vi.fn<HashAdapter['hash']>(),
    compare: vi.fn<HashAdapter['compare']>(),
  }) satisfies HashAdapter;
