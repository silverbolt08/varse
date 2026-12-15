import { stampsFor } from '../stamps';
import { interleaveKinds } from './stampSchedule';

/** The stamps the home split prints: Argus's real checks, outcomes alternating. */
export const SPLIT_POOL = interleaveKinds(stampsFor('argus'));
