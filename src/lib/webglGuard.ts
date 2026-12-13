export interface WebGLEligibility {
  allowed: boolean;
  reason:
    | 'ok'
    | 'reduced-motion'
    | 'save-data'
    | 'low-memory'
    | 'no-webgl';
}

interface NetworkInformationLike {
  saveData?: boolean;
}

interface NavigatorWithCapabilities extends Navigator {
  connection?: NetworkInformationLike;
  deviceMemory?: number;
}

export function checkWebGLEligibility(probeContext = true): WebGLEligibility {
  if (typeof window === 'undefined') {
    return { allowed: false, reason: 'no-webgl' };
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return { allowed: false, reason: 'reduced-motion' };
  }

  const nav = navigator as NavigatorWithCapabilities;
  if (nav.connection?.saveData === true) {
    return { allowed: false, reason: 'save-data' };
  }

  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4) {
    return { allowed: false, reason: 'low-memory' };
  }

  if (!(window as unknown as { WebGLRenderingContext?: unknown }).WebGLRenderingContext) {
    return { allowed: false, reason: 'no-webgl' };
  }

  if (probeContext) {
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
        testCanvas.getContext('webgl', { powerPreference: 'low-power' }) ||
        testCanvas.getContext('experimental-webgl');
      if (!gl) {
        return { allowed: false, reason: 'no-webgl' };
      }
    } catch {
      return { allowed: false, reason: 'no-webgl' };
    }
  }

  return { allowed: true, reason: 'ok' };
}
