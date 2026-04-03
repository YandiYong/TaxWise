using TaxWise.Domain.Expenses;
using TaxWise.Domain.Profiles;
using TaxWise.Infrastructure.Tax;

namespace TaxWise.Tests.Unit;

public sealed class SouthAfricaTaxEstimateCalculatorTests
{
    [Fact]
    public void Calculate_ShouldApplyDeductionsAndPrimaryRebate()
    {
        var calculator = new SouthAfricaTaxEstimateCalculator();
        var profile = new TaxProfile(
            "Yandiswa Ndarane",
            "Content creator",
            "Provisional taxpayer",
            180_000m,
            false,
            true
        );
        var expenses = new[]
        {
            new ExpenseEntry(Guid.NewGuid(), "Equipment", "Sony camera", 5_000m, 5_000m, ExpenseTaxStatus.Deductible, true, new DateOnly(2026, 4, 1)),
            new ExpenseEntry(Guid.NewGuid(), "Home Office", "Studio rent proportion", 2_500m, 2_500m, ExpenseTaxStatus.Partial, true, new DateOnly(2026, 4, 1)),
            new ExpenseEntry(Guid.NewGuid(), "Entertainment", "Netflix", 180m, 180m, ExpenseTaxStatus.Personal, false, new DateOnly(2026, 4, 1))
        };

        var result = calculator.Calculate(profile, expenses);

        Assert.Equal(5_000m, result.DeductibleExpenses);
        Assert.Equal(1_250m, result.PartialDeductionBasis);
        Assert.Equal(173_750m, result.TaxableIncome);
        Assert.Equal(14_040m, result.AnnualTaxEstimate);
        Assert.Equal(7_020m, result.ProvisionalPayment);
        Assert.Equal(1, result.MissingReceiptCount);
    }
}