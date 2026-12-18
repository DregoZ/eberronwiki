import { TestBed } from '@angular/core/testing';
import { LinkParserService, TextSegmentInternalLink } from './link-parser.service';

describe('LinkParserService', () => {
  let service: LinkParserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LinkParserService);
  });

  it('should parse standard wikilink', () => {
    const result = service.parse('[[eberron/historia]]');
    expect(result).toHaveLength(1);
    const link = result[0] as TextSegmentInternalLink;
    expect(link.isLink).toBe(true);
    expect(link.slug).toBe('eberron/historia');
    expect(link.label).toBe('eberron/historia');
    expect(link.fragment).toBeUndefined();
  });

  it('should parse wikilink with alias', () => {
    const result = service.parse('[[eberron/historia|Historia de Eberron]]');
    expect(result).toHaveLength(1);
    const link = result[0] as TextSegmentInternalLink;
    expect(link.isLink).toBe(true);
    expect(link.slug).toBe('eberron/historia');
    expect(link.label).toBe('Historia de Eberron');
    expect(link.fragment).toBeUndefined();
  });

  it('should parse wikilink with section/fragment and alias', () => {
    const result = service.parse('[[manifiesto/artefactos#t6|Dama de la Noche]]');
    expect(result).toHaveLength(1);
    const link = result[0] as TextSegmentInternalLink;
    expect(link.isLink).toBe(true);
    expect(link.slug).toBe('manifiesto/artefactos');
    expect(link.fragment).toBe('t6');
    expect(link.label).toBe('Dama de la Noche');
  });

  it('should parse wikilink with fragment only', () => {
    const result = service.parse('[[#t6|Dama de la Noche]]');
    expect(result).toHaveLength(1);
    const link = result[0] as TextSegmentInternalLink;
    expect(link.isLink).toBe(true);
    expect(link.slug).toBe('');
    expect(link.fragment).toBe('t6');
    expect(link.label).toBe('Dama de la Noche');
  });

  it('should parse wikilink with fragment and without alias', () => {
    const result = service.parse('[[#t6]]');
    expect(result).toHaveLength(1);
    const link = result[0] as TextSegmentInternalLink;
    expect(link.isLink).toBe(true);
    expect(link.slug).toBe('');
    expect(link.fragment).toBe('t6');
    expect(link.label).toBe('t6');
  });

  it('should clean leading and trailing slashes in slug', () => {
    const result = service.parse('[[/manifiesto/artefactos/#t6|Dama de la Noche]]');
    expect(result).toHaveLength(1);
    const link = result[0] as TextSegmentInternalLink;
    expect(link.slug).toBe('manifiesto/artefactos');
    expect(link.fragment).toBe('t6');
  });

  it('should preserve text surrounding the wikilink', () => {
    const text = 'Ver [[manifiesto/artefactos#t6|Dama de la Noche]] para más detalles.';
    const result = service.parse(text);
    expect(result).toHaveLength(3);
    expect(result[0]).toEqual({ isLink: false, text: 'Ver ' });
    expect(result[1]).toEqual({
      isLink: true,
      slug: 'manifiesto/artefactos',
      fragment: 't6',
      label: 'Dama de la Noche',
    });
    expect(result[2]).toEqual({ isLink: false, text: ' para más detalles.' });
  });
});
