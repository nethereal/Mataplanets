import { describe, it, expect } from 'vitest';
import { divisions } from './divisions';

describe('Solaris Path Divisions Data', () => {
    it('should have exactly 7 divisions', () => {
        expect(divisions).toHaveLength(7);
    });

    it('should include the Solar Core division', () => {
        const sun = divisions.find(d => d.id === 'solar-core');
        expect(sun).toBeDefined();
        expect(sun?.title).toContain('Solar Core');
    });

    it('should include the Jupiter division', () => {
        const jupiter = divisions.find(d => d.id === 'jupiter');
        expect(jupiter).toBeDefined();
        expect(jupiter?.title).toContain('Jupiter');
    });
});
