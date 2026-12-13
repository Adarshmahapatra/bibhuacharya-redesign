import assert from 'node:assert/strict';
import test from 'node:test';
import { checkWebGLEligibility } from '../src/lib/webglGuard.ts';

function withMockBrowser(opts, fn) {
  const prevWindow = globalThis.window;
  const prevNavigator = globalThis.navigator;
  const prevDocument = globalThis.document;

  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      WebGLRenderingContext: opts.hasWebGL === false ? undefined : function WebGLRenderingContext() {},
      matchMedia: (query) => ({
        matches: query.includes('prefers-reduced-motion') ? Boolean(opts.reducedMotion) : false,
      }),
    },
  });

  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      connection: { saveData: Boolean(opts.saveData) },
      deviceMemory: opts.deviceMemory ?? 8,
    },
  });

  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: {
      createElement: () => ({
        getContext: () => (opts.hasWebGL === false ? null : {}),
      }),
    },
  });

  try {
    fn();
  } finally {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: prevWindow });
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: prevNavigator });
    Object.defineProperty(globalThis, 'document', { configurable: true, value: prevDocument });
  }
}

test('checkWebGLEligibility disables WebGL on prefers-reduced-motion', () => {
  withMockBrowser({ reducedMotion: true }, () => {
    assert.deepEqual(checkWebGLEligibility(), { allowed: false, reason: 'reduced-motion' });
  });
});

test('checkWebGLEligibility disables WebGL on save-data', () => {
  withMockBrowser({ saveData: true }, () => {
    assert.deepEqual(checkWebGLEligibility(), { allowed: false, reason: 'save-data' });
  });
});

test('checkWebGLEligibility disables WebGL when deviceMemory < 4', () => {
  withMockBrowser({ deviceMemory: 2 }, () => {
    assert.deepEqual(checkWebGLEligibility(), { allowed: false, reason: 'low-memory' });
  });
});

test('checkWebGLEligibility falls back gracefully when WebGL context is unavailable', () => {
  withMockBrowser({ hasWebGL: false }, () => {
    assert.deepEqual(checkWebGLEligibility(), { allowed: false, reason: 'no-webgl' });
  });
});

test('checkWebGLEligibility allows WebGL on capable devices', () => {
  withMockBrowser({ reducedMotion: false, saveData: false, deviceMemory: 8, hasWebGL: true }, () => {
    assert.deepEqual(checkWebGLEligibility(), { allowed: true, reason: 'ok' });
  });
});
