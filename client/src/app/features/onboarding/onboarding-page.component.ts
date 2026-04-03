import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaxwiseStore } from '../../state/taxwise.store';

@Component({
  selector: 'app-onboarding-page',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="tw-page-shell">
      <section class="tw-panel tw-grid-2" style="overflow: hidden;">
        <div style="padding: 36px; background: linear-gradient(180deg, var(--tw-sand-50) 0%, white 100%);">
          <p class="tw-kicker">Start with context</p>
          <h1 class="tw-title">Teach <span>Tax-Wise</span> who you are.</h1>
          <p class="tw-copy" style="margin: 18px 0 28px; max-width: 34rem;">
            The platform should understand your work before it tries to estimate tax. Capture the
            basics once, then every expense and recommendation becomes more accurate.
          </p>

          <div class="tw-grid-3">
            <article class="tw-card">
              <p class="tw-kicker">1</p>
              <h3>Profile the taxpayer</h3>
              <p class="tw-meta">Work type, income pattern, VAT status, and filing position.</p>
            </article>
            <article class="tw-card">
              <p class="tw-kicker">2</p>
              <h3>Set the baseline</h3>
              <p class="tw-meta">Your income feeds the first tax estimate and provisional split.</p>
            </article>
            <article class="tw-card">
              <p class="tw-kicker">3</p>
              <h3>Unlock guided actions</h3>
              <p class="tw-meta">Dashboard warnings and expense advice become role-specific.</p>
            </article>
          </div>
        </div>

        <div style="padding: 36px;">
          <p class="tw-kicker">Onboarding</p>
          <h2 style="margin: 0 0 10px; font-size: 2rem;">South Africa creator tax profile</h2>
          <p class="tw-copy" style="margin-bottom: 24px;">
            This first version targets individuals and self-employed taxpayers who need SARS guidance.
          </p>

          <form class="tw-form-grid" (ngSubmit)="save()">
            <div class="tw-form-grid tw-columns-2">
              <div class="tw-field">
                <label for="fullName">Full name</label>
                <input id="fullName" class="tw-input" [(ngModel)]="fullName" name="fullName" />
              </div>

              <div class="tw-field">
                <label for="occupation">Occupation</label>
                <input id="occupation" class="tw-input" [(ngModel)]="occupation" name="occupation" />
              </div>
            </div>

            <div class="tw-form-grid tw-columns-2">
              <div class="tw-field">
                <label for="taxpayerType">Taxpayer type</label>
                <select id="taxpayerType" class="tw-select" [(ngModel)]="taxpayerType" name="taxpayerType">
                  <option>Provisional taxpayer</option>
                  <option>Individual taxpayer</option>
                  <option>Side-hustle creator</option>
                </select>
              </div>

              <div class="tw-field">
                <label for="annualIncome">Annual income (ZAR)</label>
                <input id="annualIncome" class="tw-input" [(ngModel)]="annualIncome" name="annualIncome" type="number" min="0" />
              </div>
            </div>

            <div class="tw-field">
              <label for="vatRegistered">VAT status</label>
              <select id="vatRegistered" class="tw-select" [(ngModel)]="vatRegistered" name="vatRegistered">
                <option [ngValue]="false">Not VAT registered</option>
                <option [ngValue]="true">VAT registered</option>
              </select>
            </div>

            <div class="tw-card" style="background: var(--tw-mint-100);">
              <p class="tw-kicker">Why this matters</p>
              <p class="tw-meta" style="margin: 0;">
                Tax-Wise will use this profile to classify likely deductions, prioritize missing
                receipts, and estimate provisional payments as you add expenses.
              </p>
            </div>

            <button class="tw-button tw-button-primary" type="submit">Create my tax workspace</button>
          </form>
        </div>
      </section>
    </div>
  `
})
export class OnboardingPageComponent {
  fullName = 'Yandiswa Ndarane';
  occupation = 'Content creator';
  taxpayerType = 'Provisional taxpayer';
  annualIncome = 180000;
  vatRegistered = false;

  constructor(
    private readonly store: TaxwiseStore,
    private readonly router: Router
  ) {}

  save(): void {
    this.store.completeOnboarding({
      fullName: this.fullName,
      occupation: this.occupation,
      taxpayerType: this.taxpayerType,
      annualIncome: Number(this.annualIncome),
      vatRegistered: this.vatRegistered
    });

    void this.router.navigate(['/dashboard']);
  }
}
