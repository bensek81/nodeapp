import { TestBed } from '@angular/core/testing';
import { ExportService } from './export.service';
import { Snippet } from '../models/snippet.model';

const SAMPLE: Snippet = {
  id: 'js_7',
  category: 'javascript',
  legacyId: 7,
  title: 'Fetch JSON',
  description: 'const x=1;function f(){return x;}',
  link: 'https://developer.mozilla.org',
  keywords: ['fetch'],
  createdAt: new Date('2025-03-01T12:00:00Z'),
};

describe('ExportService', () => {
  let service: ExportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExportService);
  });

  it('beautifies JS code and formats legacy-compatible file content', () => {
    const out = service.formatSnippetFileContent(SAMPLE);
    expect(out).toContain('7');
    expect(out).toContain('2025-03-01T12:00:00.000Z');
    expect(out).toContain('Fetch JSON');
    expect(out).toContain('https://developer.mozilla.org');
    expect(out).toContain('const x = 1;');
  });

  it('triggers Blob URL download for single and bulk exports', () => {
    const createSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock');
    const revokeSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});

    service.downloadSnippet(SAMPLE, 'js');
    service.downloadBulkSnippets([SAMPLE], 'javascript', 'txt');

    expect(createSpy).toHaveBeenCalledTimes(2);
    expect(clickSpy).toHaveBeenCalledTimes(2);

    createSpy.mockRestore();
    revokeSpy.mockRestore();
    clickSpy.mockRestore();
  });
});
