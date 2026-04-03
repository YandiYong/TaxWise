using TaxWise.Domain.Estimates;
using TaxWise.Domain.Expenses;
using TaxWise.Domain.Profiles;

namespace TaxWise.Application.Tax;

public interface ITaxEstimateCalculator
{
    TaxEstimateSnapshot Calculate(TaxProfile profile, IReadOnlyCollection<ExpenseEntry> expenses);
}
