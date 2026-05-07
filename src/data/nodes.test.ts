import { describe, it, expect } from 'vitest';
import { corporateNodes } from './nodes';

describe('Corporate Nodes Data', () => {
    it('should have exactly 6 operational nodes', () => {
        expect(corporateNodes).toHaveLength(6);
    });

    it('should contain the Mercury node', () => {
        const merc = corporateNodes.find(n => n.location === 'Caloris');
        expect(merc).toBeDefined();
        expect(merc?.country).toBe('Mercury');
    });

    it('should contain the Saturn node', () => {
        const sat = corporateNodes.find(n => n.location === 'Titan');
        expect(sat).toBeDefined();
        expect(sat?.role).toBe('Hydrocarbon Synth');
    });

    it('should have unique IDs for all nodes', () => {
        const ids = corporateNodes.map(n => n.id);
        const uniqueIds = new Set(ids);
        expect(uniqueIds.size).toBe(ids.length);
    });
});
