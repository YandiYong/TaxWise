using TaxWise.Domain.Estimates;

namespace TaxWise.Application.Contracts;

public sealed record EstimateResponse(
    decimal AnnualIncome,
    decimal DeductibleExpenses,
    decimal PartialDeductionBasis,
    decimal TaxableIncome,
    decimal AnnualTaxEstimate,
    decimal ProvisionalPayment,
    int ExpenseCount,
    int MissingReceiptCount
)
{
    public static EstimateResponse FromDomain(TaxEstimateSnapshot snapshot) =>
        new(
            snapshot.AnnualIncome,
            snapshot.DeductibleExpenses,
            snapshot.PartialDeductionBasis,
            snapshot.TaxableIncome,
            snapshot.AnnualTaxEstimate,
            snapshot.ProvisionalPayment,
            snapshot.ExpenseCount,
            snapshot.MissingReceiptCount
        );
}
