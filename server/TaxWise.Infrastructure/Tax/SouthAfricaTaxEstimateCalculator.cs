using TaxWise.Application.Tax;
using TaxWise.Domain.Estimates;
using TaxWise.Domain.Expenses;
using TaxWise.Domain.Profiles;

namespace TaxWise.Infrastructure.Tax;

public sealed class SouthAfricaTaxEstimateCalculator : ITaxEstimateCalculator
{
    private const decimal PrimaryRebate = 17_235m;

    public TaxEstimateSnapshot Calculate(TaxProfile profile, IReadOnlyCollection<ExpenseEntry> expenses)
    {
        var deductibleExpenses = expenses
            .Where(expense => expense.TaxStatus == ExpenseTaxStatus.Deductible)
            .Sum(expense => expense.ActualAmount);

        var partialDeductionBasis = expenses
            .Where(expense => expense.TaxStatus == ExpenseTaxStatus.Partial)
            .Sum(expense => expense.ActualAmount * 0.5m);

        var taxableIncome = Math.Max(0m, profile.AnnualIncome - deductibleExpenses - partialDeductionBasis);
        var taxBeforeRebate = CalculateBracketTax(taxableIncome);
        var annualTaxEstimate = Math.Max(0m, taxBeforeRebate - PrimaryRebate);
        var provisionalPayment = annualTaxEstimate / 2m;
        var missingReceiptCount = expenses.Count(expense => !expense.HasReceipt);

        return new TaxEstimateSnapshot(
            profile.AnnualIncome,
            deductibleExpenses,
            partialDeductionBasis,
            taxableIncome,
            decimal.Round(annualTaxEstimate, 2),
            decimal.Round(provisionalPayment, 2),
            expenses.Count,
            missingReceiptCount
        );
    }

    private static decimal CalculateBracketTax(decimal taxableIncome)
    {
        if (taxableIncome <= 237_100m)
        {
            return taxableIncome * 0.18m;
        }

        if (taxableIncome <= 370_500m)
        {
            return 42_678m + ((taxableIncome - 237_100m) * 0.26m);
        }

        return 77_362m + ((taxableIncome - 370_500m) * 0.31m);
    }
}
