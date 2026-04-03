namespace TaxWise.Application.Contracts;

public sealed record DashboardSummaryResponse(
    string FullName,
    string Occupation,
    string TaxpayerType,
    int ComplianceScore,
    int ExpenseCount,
    int MissingReceiptCount,
    decimal TaxableIncome,
    decimal AnnualTaxEstimate,
    decimal ProvisionalPayment
);
