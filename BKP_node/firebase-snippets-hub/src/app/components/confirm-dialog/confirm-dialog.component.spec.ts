import { TestBed } from '@angular/core/testing';
import { ConfirmDialogComponent } from './confirm-dialog.component';

describe('ConfirmDialogComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmDialogComponent],
    }).compileComponents();
  });

  it('renders title and message and emits confirmed/cancelled', () => {
    const fixture = TestBed.createComponent(ConfirmDialogComponent);
    fixture.componentRef.setInput('title', 'Delete Snippet');
    fixture.componentRef.setInput('message', 'Delete test snippet?');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Delete Snippet');
    expect(el.textContent).toContain('Delete test snippet?');

    let confirmedCount = 0;
    let cancelledCount = 0;
    fixture.componentInstance.confirmed.subscribe(() => confirmedCount++);
    fixture.componentInstance.cancelled.subscribe(() => cancelledCount++);

    const closeBtn = el.querySelector('.icon-btn') as HTMLButtonElement;
    closeBtn.click();
    expect(cancelledCount).toBe(1);

    const cancelBtn = el.querySelector('.btn-ghost') as HTMLButtonElement;
    cancelBtn.click();
    expect(cancelledCount).toBe(2);

    const confirmBtn = el.querySelector('.btn-danger') as HTMLButtonElement;
    confirmBtn.click();
    expect(confirmedCount).toBe(1);
  });

  it('dismisses on Escape key and backdrop click, and locks when busy', () => {
    const fixture = TestBed.createComponent(ConfirmDialogComponent);
    fixture.detectChanges();

    let cancelledCount = 0;
    fixture.componentInstance.cancelled.subscribe(() => cancelledCount++);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(cancelledCount).toBe(1);

    const backdrop = fixture.nativeElement.querySelector('.confirm-backdrop') as HTMLElement;
    backdrop.click();
    expect(cancelledCount).toBe(2);

    fixture.componentRef.setInput('busy', true);
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    backdrop.click();
    expect(cancelledCount).toBe(2);
    expect((fixture.nativeElement.querySelector('.btn-danger') as HTMLButtonElement).disabled).toBe(true);
  });
});
