import { expect, it } from 'vitest';

import { CREDIT_COSTS as SERVER_COSTS } from '../../../../backend/src/lib/ai-gateway';
import { CREDIT_COSTS } from '../creditTypes';

it('quotes the prices the server charges', () => {
  expect(CREDIT_COSTS).toEqual(SERVER_COSTS);
});
