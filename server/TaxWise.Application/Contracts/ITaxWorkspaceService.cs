using TaxWise.Domain.Estimates;
using TaxWise.Domain.Expenses;
using TaxWise.Domain.Profiles;

namespace TaxWise.Application.Contracts;

public interface ITaxWorkspaceService
{
    TaxProfile GetProfile();
    TaxProfile SaveProfile(SaveTaxProfileRequest request);
    IReadOnlyList<ExpenseEntry> GetExpenses();
    ExpenseEntry AddExpense(CreateExpenseRequest request);
    TaxEstimateSnapshot GetCurrentEstimate();
}
