import { TestBed } from '@angular/core/testing';
import { PaginationBarComponent } from './pagination-bar.component';

describe('PaginationBarComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationBarComponent],
    }).compileComponents();
  });

  it('renders item range, page indicator, and emits pageSelected / lastSelected', () => {
    const fixture = TestBed.createComponent(PaginationBarComponent);
    fixture.componentRef.setInput('startItem', 26);
    fixture.componentRef.setInput('endItem', 50);
    fixture.componentRef.setInput('totalKnown', 100);
    fixture.componentRef.setInput('cachedCount', 50);
    fixture.componentRef.setInput('fullyLoaded', false);
    fixture.componentRef.setInput('filtered', false);
    fixture.componentRef.setInput('currentPage', 2);
    fixture.componentRef.setInput('totalPages', 4);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Showing 26–50');
    expect(el.textContent).toContain('of 100');
    expect(el.textContent).toContain('(50 cached)');
    expect(el.textContent).toContain('Page 2 / 4');

    const pages: number[] = [];
    let lastClicks = 0;
    fixture.componentInstance.pageSelected.subscribe((p) => pages.push(p));
    fixture.componentInstance.lastSelected.subscribe(() => lastClicks++);

    (el.querySelector('[data-testid="pager-first"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="pager-prev"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="pager-next"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="pager-last"]') as HTMLButtonElement).click();

    expect(pages).toEqual([1, 1, 3]);
    expect(lastClicks).toBe(1);
  });

  it('disables First/Prev on page 1 and Next/Last on final page', () => {
    const fixture = TestBed.createComponent(PaginationBarComponent);
    fixture.componentRef.setInput('startItem', 1);
    fixture.componentRef.setInput('endItem', 25);
    fixture.componentRef.setInput('totalKnown', 25);
    fixture.componentRef.setInput('currentPage', 1);
    fixture.componentRef.setInput('totalPages', 1);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect((el.querySelector('[data-testid="pager-first"]') as HTMLButtonElement).disabled).toBe(true);
    expect((el.querySelector('[data-testid="pager-prev"]') as HTMLButtonElement).disabled).toBe(true);
    expect((el.querySelector('[data-testid="pager-next"]') as HTMLButtonElement).disabled).toBe(true);
    expect((el.querySelector('[data-testid="pager-last"]') as HTMLButtonElement).disabled).toBe(true);
  });
});
