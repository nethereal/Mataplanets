import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as THREE from 'three';
import { SceneManager } from './SceneManager';

// Mock Three.js
vi.mock('three', async () => {
    const actual = await vi.importActual('three');
    return {
        ...actual as any,
        WebGLRenderer: vi.fn().mockImplementation(() => ({
            setPixelRatio: vi.fn(),
            setSize: vi.fn(),
            render: vi.fn(),
            domElement: document.createElement('canvas'),
        })),
    };
});

// Mock three-stdlib
vi.mock('three-stdlib', () => ({
    GLTFLoader: vi.fn().mockImplementation(() => ({
        load: vi.fn((url, callback) => callback({ scene: new THREE.Group() })),
    })),
}));

describe('SceneManager', () => {
    let canvas: HTMLCanvasElement;

    beforeEach(() => {
        canvas = document.createElement('canvas');
    });

    it('should initialize with a canvas', () => {
        const manager = new SceneManager(canvas);
        expect(manager).toBeDefined();
        expect(manager.renderer).toBeDefined();
    });

    it('should have a camera and scene', () => {
        const manager = new SceneManager(canvas);
        expect(manager.camera).toBeDefined();
        expect(manager.scene).toBeDefined();
    });
});
