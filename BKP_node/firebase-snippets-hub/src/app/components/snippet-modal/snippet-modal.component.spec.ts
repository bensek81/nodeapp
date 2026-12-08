import { TestBed } from '@angular/core/testing';
import { SnippetModalComponent } from './snippet-modal.component';
import { Snippet, SnippetInput } from '../../models/snippet.model';

const SAMPLE_SNIPPET: Snippet = {
  id: 'cpp_42',
  category: 'cpp',
  legacyId: 42,
  title: 'Hello World in C++',
  description: '#include <iostream>\nint main() { std::cout << "Hi"; }',
  link: 'https://example.com/cpp',
  keywords: ['iostream', 'basics'],
  createdAt: new Date('2025-01-01T00:00:00Z'),
};

describe('SnippetModalComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SnippetModalComponent],
    }).compileComponents();
  });

  it('displays snippet details in view mode and dismisses on X, Escape, and backdrop', () => {
    const fixture = TestBed.createComponent(SnippetModalComponent);
    fixture.componentRef.setInput('mode', 'view');
    fixture.componentRef.setInput('snippet', SAMPLE_SNIPPET);
    fixture.componentRef.setInput('languageHint', 'cpp');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Hello World in C++');
    expect(el.textContent).toContain('https://example.com/cpp');

    let closeCount = 0;
    fixture.componentInstance.close.subscribe(() => closeCount++);

    (el.querySelector('.icon-btn') as HTMLButtonElement).click();
    expect(closeCount).toBe(1);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(closeCount).toBe(2);

    (el.querySelector('.modal-backdrop') as HTMLElement).click();
    expect(closeCount).toBe(3);
  });

  it('validates empty fields in create mode and emits normalized SnippetInput', () => {
    const fixture = TestBed.createComponent(SnippetModalComponent);
    fixture.componentRef.setInput('mode', 'create');
    fixture.componentRef.setInput('defaultCategory', 'python');
    fixture.detectChanges();

    const emitted: SnippetInput[] = [];
    fixture.componentInstance.save.subscribe((val) => emitted.push(val));

    // Submit empty -> validation error
    fixture.componentInstance.submitForm();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.form-error')?.textContent).toContain('Title is required');
    expect(emitted.length).toBe(0);

    fixture.componentInstance.formTitle = 'List Comprehension';
    fixture.componentInstance.submitForm();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.form-error')?.textContent).toContain('Code / Description is required');
    expect(emitted.length).toBe(0);

    fixture.componentInstance.formDescription = '[x * 2 for x in range(5)]';
    fixture.componentInstance.formKeywords = 'list, Loop, list';
    fixture.componentInstance.formLink = 'relative/path';
    fixture.componentInstance.submitForm();

    expect(emitted.length).toBe(1);
    expect(emitted[0]).toEqual({
      category: 'python',
      title: 'List Comprehension',
      description: '[x * 2 for x in range(5)]',
      link: 'relative/path',
      keywords: ['list', 'loop'],
    });
  });

  it('blocks Escape dismissal and disables controls while saving', () => {
    const fixture = TestBed.createComponent(SnippetModalComponent);
    fixture.componentRef.setInput('mode', 'create');
    fixture.componentRef.setInput('saving', true);
    fixture.detectChanges();

    let closeCount = 0;
    fixture.componentInstance.close.subscribe(() => closeCount++);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(closeCount).toBe(0);

    const submitBtn = fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(submitBtn.disabled).toBe(true);
    expect(submitBtn.textContent).toContain('Saving...');
  });
});
