import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgClass } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TaxStatus, TaxwiseStore } from '../../state/taxwise.store';

@Component({
  selector: 'app-expenses-page',
  standalone: true,
  imports: [CommonModule, FormsModule, NgClass, RouterLink, RouterLinkActive],
  template: `
    <div class="tw-page-shell tw-shell-layout">
      <aside class="tw-panel tw-sidebar">
        <div>
          <p class="tw-kicker" style="color: rgba(255,255,255,0.7);">Tax-Wise</p>
          <h2 style="margin: 0; font-size: 2rem;">Expense ledger</h2>
        </div>

        <nav>
          <a routerLink="/dashboard" routerLinkActive="active" class="tw-nav-link">Overview</a>
          <a routerLink="/expenses" routerLinkActive="active" class="tw-nav-link">Expenses</a>
        </nav>

        <div class="tw-card" style="background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.12); color: white;">
          <p class="tw-kicker" style="color: rgba(255,255,255,0.65);">Deduction totals</p>
          <p class="tw-meta" style="color: rgba(255,255,255,0.82); margin: 0;">Fully deductible: R {{ store.deductibleTotal() | number: '1.0-0' }}</p>
          <p class="tw-meta" style="color: rgba(255,255,255,0.82); margin: 8px 0 0;">Partial deduction basis: R {{ store.partialDeductionTotal() | number: '1.0-0' }}</p>
        </div>
      </aside>

      <main class="tw-main">
        <section class="tw-panel" style="padding: 28px;">
          <p class="tw-kicker">Track and classify</p>
          <h1 class="tw-title" style="font-size: clamp(2rem, 3vw, 3rem);">Business <span>expenses</span></h1>
          <p class="tw-copy" style="margin: 16px 0 24px; max-width: 44rem;">
            This first slice captures the core loop: add an expense, record whether the receipt exists,
            and immediately update the estimate that will power the AI advisor.
          </p>

          <div class="tw-grid-2" style="align-items: start;">
            <form class="tw-card tw-form-grid" (ngSubmit)="saveExpense()">
              <div class="tw-form-grid tw-columns-2">
                <div class="tw-field">
                  <label for="category">Category</label>
                  <select id="category" class="tw-select" [(ngModel)]="category" name="category">
                    <option>Equipment</option>
                    <option>Software</option>
                    <option>Internet</option>
                    <option>Home Office</option>
                    <option>Transport</option>
                    <option>Platform Fees</option>
                  </select>
                </div>

                <div class="tw-field">
                  <label for="taxStatus">Tax status</label>
                  <select id="taxStatus" class="tw-select" [(ngModel)]="taxStatus" name="taxStatus">
                    <option value="deductible">Deductible</option>
                    <option value="partial">Partial</option>
                    <option value="personal">Personal</option>
                  </select>
                </div>
              </div>

              <div class="tw-field">
                <label for="description">Description</label>
                <input id="description" class="tw-input" [(ngModel)]="description" name="description" />
              </div>

              <div class="tw-form-grid tw-columns-2">
                <div class="tw-field">
                  <label for="projectedAmount">Projected amount</label>
                  <input id="projectedAmount" class="tw-input" [(ngModel)]="projectedAmount" name="projectedAmount" type="number" min="0" />
                </div>

                <div class="tw-field">
                  <label for="actualAmount">Actual amount</label>
                  <input id="actualAmount" class="tw-input" [(ngModel)]="actualAmount" name="actualAmount" type="number" min="0" />
                </div>
              </div>

              <label style="display: flex; gap: 10px; align-items: center; font-family: Arial, sans-serif; color: var(--tw-ink-600);">
                <input [(ngModel)]="hasReceipt" name="hasReceipt" type="checkbox" /> Receipt already uploaded
              </label>

              <button class="tw-button tw-button-primary" type="submit">Add expense and recalculate</button>
            </form>

            <div class="tw-card">
              <p class="tw-kicker">Live result</p>
              <h3 style="margin-bottom: 10px;">Estimated annual tax</h3>
              <div class="tw-metric">R {{ store.annualTaxEstimate() | number: '1.0-0' }}</div>
              <p class="tw-meta">Each save updates the in-memory estimate for the current profile.</p>

              <div class="tw-grid-2" style="margin-top: 18px;">
                <div class="tw-card" style="padding: 16px; background: var(--tw-mint-100);">
                  <p class="tw-kicker">Taxable income</p>
                  <strong>R {{ store.taxableIncome() | number: '1.0-0' }}</strong>
                </div>
                <div class="tw-card" style="padding: 16px; background: #fff7e7;">
                  <p class="tw-kicker">Provisional split</p>
                  <strong>R {{ store.provisionalPayment() | number: '1.0-0' }}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="tw-panel" style="padding: 28px; margin-top: 20px;">
          <p class="tw-kicker">Ledger</p>
          <table class="tw-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Actual</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              @for (expense of store.expenses(); track expense.id) {
                <tr>
                  <td>{{ expense.category }}</td>
                  <td>{{ expense.description }}</td>
                  <td>R {{ expense.actualAmount | number: '1.0-0' }}</td>
                  <td>
                    <span class="tw-chip" [ngClass]="{
                      'tw-badge-warning': expense.taxStatus === 'partial',
                      'tw-badge-danger': expense.taxStatus === 'personal'
                    }">
                      {{ expense.taxStatus }}
                    </span>
                  </td>
                  <td>{{ expense.hasReceipt ? 'Ready' : 'Missing' }}</td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="5" style="text-align: center; padding: 28px; color: var(--tw-ink-400);">
                    No expenses logged yet. Add the first one to start the tax estimate loop.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </section>
      </main>
    </div>
  `
})
export class ExpensesPageComponent {
  protected readonly store = inject(TaxwiseStore);

  category = 'Equipment';
  taxStatus: TaxStatus = 'deductible';
  description = 'Sony camera for branded shoots';
  projectedAmount = 5000;
  actualAmount = 5000;
  hasReceipt = true;

  saveExpense(): void {
    if (!this.description.trim()) {
      return;
    }

    this.store.addExpense({
      category: this.category,
      description: this.description,
      projectedAmount: Number(this.projectedAmount),
      actualAmount: Number(this.actualAmount),
      taxStatus: this.taxStatus,
      hasReceipt: this.hasReceipt
    });

    this.description = '';
    this.projectedAmount = 0;
    this.actualAmount = 0;
    this.hasReceipt = false;
  }
}
