import { afterEach, describe, expect, it, vi } from 'vitest';
import { canUseWebGL } from '../../lib/stage/webgl';

afterEach(() => vi.restoreAllMocks());

describe('canUseWebGL', () => {
  it('is false when the browser gives no WebGL context', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    expect(canUseWebGL()).toBe(false);
  });

  it('is true when a WebGL context is available', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(((type: string) =>
      type === 'webgl2' || type === 'webgl' ? ({} as WebGLRenderingContext) : null) as never);
    expect(canUseWebGL()).toBe(true);
  });
});
