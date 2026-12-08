import { TestBed } from '@angular/core/testing';
import { CodeBlockComponent } from './code-block.component';

describe('CodeBlockComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeBlockComponent],
    }).compileComponents();
  });

  it('truncates blocks over 30 lines in compact mode and toggles full code', () => {
    const longCode = Array.from({ length: 45 }, (_, i) => `const line${i + 1} = ${i + 1};`).join(
      '\n'
    );

    const fixture = TestBed.createComponent(CodeBlockComponent);
    fixture.componentRef.setInput('code', longCode);
    fixture.componentRef.setInput('language', 'javascript');
    fixture.componentRef.setInput('compact', true);
    fixture.componentRef.setInput('eager', true);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance.isTruncatable()).toBe(true);
    expect(fixture.componentInstance.displayCode().split('\n').length).toBe(30);

    const toggleBtn = el.querySelector('[data-testid="toggle-full-code"]') as HTMLButtonElement;
    expect(toggleBtn.textContent).toContain('Show full code (45 lines)');

    toggleBtn.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.expanded()).toBe(true);
    expect(fixture.componentInstance.displayCode().split('\n').length).toBe(45);
    expect(toggleBtn.textContent).toContain('Collapse');
  });

  it('does not show truncation toggle for short snippets', () => {
    const fixture = TestBed.createComponent(CodeBlockComponent);
    fixture.componentRef.setInput('code', 'const a = 1;\nconst b = 2;');
    fixture.componentRef.setInput('compact', true);
    fixture.componentRef.setInput('eager', true);
    fixture.detectChanges();

    expect(fixture.componentInstance.isTruncatable()).toBe(false);
    expect(fixture.nativeElement.querySelector('[data-testid="toggle-full-code"]')).toBeNull();
  });
});
