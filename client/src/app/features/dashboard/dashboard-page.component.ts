import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TaxwiseStore } from '../../state/taxwise.store';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="tw-page-shell tw-shell-layout">
      <aside class="tw-panel tw-sidebar">
        <div>
          <p class="tw-kicker" style="color: rgba(255,255,255,0.7);">Tax-Wise</p>
          <h2 style="margin: 0; font-size: 2rem;">Compliance hub</h2>
          <p class="tw-copy" style="color: rgba(255,255,255,0.72); margin-top: 12px;">
            Built for creators and self-employed taxpayers who need live SARS context.
          </p>
        </div>

        <nav>
          <a routerLink="/dashboard" routerLinkActive="active" class="tw-nav-link">Overview</a>
          <a routerLink="/expenses" routerLinkActive="active" class="tw-nav-link">Expenses</a>
          <span class="tw-nav-link tw-nav-link-disabled" aria-disabled="true" title="Coming soon">Savings goals</span>
          <span class="tw-nav-link tw-nav-link-disabled" aria-disabled="true" title="Coming soon">AI coach</span>
        </nav>

        <div class="tw-card" style="background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.12); color: white;">
          <p class="tw-kicker" style="color: rgba(255,255,255,0.65);">Live estimate</p>
          <div class="tw-metric" style="color: white;">R {{ store.annualTaxEstimate() | number: '1.0-0' }}</div>
          <p class="tw-meta" style="color: rgba(255,255,255,0.74); margin-bottom: 0;">
            Provisional payment target: R {{ store.provisionalPayment() | number: '1.0-0' }}
          </p>
        </div>
      </aside>

      <main class="tw-main">
        <section class="tw-panel tw-hero">
          <p class="tw-kicker" style="color: rgba(255,255,255,0.64);">Overview</p>
          <h1 class="tw-title" style="max-width: 10ch;">{{ profile().fullName }}'s <span style="color: var(--tw-gold-200);">tax workspace</span></h1>
          <p class="tw-copy" style="color: rgba(255,255,255,0.82); max-width: 42rem; margin-top: 18px;">
            Your profile is complete. The next priority is building a receipt-backed expense history so
            the estimate becomes decision-grade instead of directional.
          </p>
        </section>

        <section class="tw-stat-grid" style="margin-top: 20px;">
          <article class="tw-card">
            <p class="tw-kicker">Compliance score</p>
            <div class="tw-metric">{{ store.complianceScore() }}%</div>
            <p class="tw-meta">Higher once expenses have receipts and your income baseline is set.</p>
          </article>
          <article class="tw-card">
            <p class="tw-kicker">Taxable income</p>
            <div class="tw-metric">R {{ store.taxableIncome() | number: '1.0-0' }}</div>
            <p class="tw-meta">Annual income after fully and partially deductible expenses.</p>
          </article>
          <article class="tw-card">
            <p class="tw-kicker">Tracked expenses</p>
            <div class="tw-metric">{{ store.expenses().length }}</div>
            <p class="tw-meta">Start with equipment, internet, transport, and home office costs.</p>
          </article>
        </section>

        <section class="tw-grid-2" style="margin-top: 20px; align-items: start;">
          <article class="tw-card">
            <p class="tw-kicker">SARS priorities</p>
            <h3>What the system knows so far</h3>
            <div style="display: grid; gap: 12px; margin-top: 16px;">
              <div class="tw-chip">{{ profile().taxpayerType }}</div>
              <div class="tw-chip">Occupation: {{ profile().occupation }}</div>
              <div class="tw-chip" [class.tw-badge-warning]="!profile().vatRegistered">{{ profile().vatRegistered ? 'VAT registered' : 'Not VAT registered' }}</div>
              <div class="tw-chip tw-badge-danger" *ngIf="receiptGap() > 0">{{ receiptGap() }} expenses still need receipts</div>
            </div>
          </article>

          <article class="tw-card">
            <p class="tw-kicker">Next best actions</p>
            <h3>Recommended this week</h3>
            <ul style="font-family: Arial, sans-serif; color: var(--tw-ink-600); line-height: 1.8; padding-left: 18px; margin-bottom: 0;">
              <li>Add at least three business expenses with receipt status.</li>
              <li>Review whether transport or home office costs are partially deductible.</li>
              <li>Use the provisional estimate to start a savings target before the next filing deadline.</li>
            </ul>
            <a routerLink="/expenses" class="tw-button tw-button-primary" style="display: inline-block; margin-top: 18px; text-decoration: none;">Track expenses now</a>
          </article>
        </section>
      </main>
    </div>
  `
})
export class DashboardPageComponent {
  protected readonly store = inject(TaxwiseStore);
  protected readonly profile = this.store.profile;
  protected readonly receiptGap = computed(
    () => this.store.expenses().filter((expense) => !expense.hasReceipt).length
  );
}
