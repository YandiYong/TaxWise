import { Injectable, computed, signal } from '@angular/core';

export type TaxStatus = 'deductible' | 'partial' | 'personal';

export interface TaxProfile {
  fullName: string;
  occupation: string;
  taxpayerType: string;
  annualIncome: number;
  vatRegistered: boolean;
  onboardingComplete: boolean;
}

export interface ExpenseEntry {
  id: number;
  category: string;
  description: string;
  projectedAmount: number;
  actualAmount: number;
  taxStatus: TaxStatus;
  hasReceipt: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaxwiseStore {
  private readonly profileState = signal<TaxProfile>({
    fullName: '',
    occupation: '',
    taxpayerType: 'Provisional taxpayer',
    annualIncome: 0,
    vatRegistered: false,
    onboardingComplete: false
  });

  private readonly expensesState = signal<ExpenseEntry[]>([]);

  readonly profile = this.profileState.asReadonly();
  readonly expenses = this.expensesState.asReadonly();

  readonly deductibleTotal = computed(() =>
    this.expensesState()
      .filter((expense: ExpenseEntry) => expense.taxStatus === 'deductible')
      .reduce((total: number, expense: ExpenseEntry) => total + expense.actualAmount, 0)
  );

  readonly partialDeductionTotal = computed(() =>
    this.expensesState()
      .filter((expense: ExpenseEntry) => expense.taxStatus === 'partial')
      .reduce((total: number, expense: ExpenseEntry) => total + expense.actualAmount * 0.5, 0)
  );

  readonly taxableIncome = computed(() =>
    Math.max(0, this.profileState().annualIncome - this.deductibleTotal() - this.partialDeductionTotal())
  );

  readonly annualTaxEstimate = computed(() => {
    const taxableIncome = this.taxableIncome();

    let taxBeforeRebate = 0;

    if (taxableIncome <= 237_100) {
      taxBeforeRebate = taxableIncome * 0.18;
    } else if (taxableIncome <= 370_500) {
      taxBeforeRebate = 42_678 + (taxableIncome - 237_100) * 0.26;
    } else {
      taxBeforeRebate = 77_362 + (taxableIncome - 370_500) * 0.31;
    }

    return Math.max(0, taxBeforeRebate - 17_235);
  });

  readonly provisionalPayment = computed(() => this.annualTaxEstimate() / 2);

  readonly complianceScore = computed(() => {
    const profile = this.profileState();
    const onboardingWeight = profile.onboardingComplete ? 45 : 0;
    const receiptCoverage = this.expensesState().length === 0
      ? 10
      : Math.round((this.expensesState().filter((expense: ExpenseEntry) => expense.hasReceipt).length / this.expensesState().length) * 35);
    const incomeWeight = profile.annualIncome > 0 ? 20 : 0;

    return onboardingWeight + receiptCoverage + incomeWeight;
  });

  completeOnboarding(profile: Omit<TaxProfile, 'onboardingComplete'>): void {
    this.profileState.set({
      ...profile,
      onboardingComplete: true
    });
  }

  addExpense(expense: Omit<ExpenseEntry, 'id'>): void {
    this.expensesState.update((expenses: ExpenseEntry[]) => [
      {
        ...expense,
        id: expenses.length + 1
      },
      ...expenses
    ]);
  }
}
