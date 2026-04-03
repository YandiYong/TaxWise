namespace TaxWise.Domain.Estimates;

public sealed record TaxEstimateSnapshot(
    decimal AnnualIncome,
    decimal DeductibleExpenses,
    decimal PartialDeductionBasis,
    decimal TaxableIncome,
    decimal AnnualTaxEstimate,
    decimal ProvisionalPayment,
    int ExpenseCount,
    int MissingReceiptCount
);
