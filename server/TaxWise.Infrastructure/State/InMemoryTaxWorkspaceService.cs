using TaxWise.Application.Contracts;
using TaxWise.Application.Tax;
using TaxWise.Domain.Estimates;
using TaxWise.Domain.Expenses;
using TaxWise.Domain.Profiles;

namespace TaxWise.Infrastructure.State;

public sealed class InMemoryTaxWorkspaceService : ITaxWorkspaceService
{
    private readonly ITaxEstimateCalculator taxEstimateCalculator;
    private readonly List<ExpenseEntry> expenses = [];
    private TaxProfile profile = new(string.Empty, string.Empty, "Provisional taxpayer", 0m, false, false);

    public InMemoryTaxWorkspaceService(ITaxEstimateCalculator taxEstimateCalculator)
    {
        this.taxEstimateCalculator = taxEstimateCalculator;
    }

    public TaxProfile GetProfile() => profile;

    public TaxProfile SaveProfile(SaveTaxProfileRequest request)
    {
        profile = new TaxProfile(
            request.FullName.Trim(),
            request.Occupation.Trim(),
            request.TaxpayerType.Trim(),
            request.AnnualIncome,
            request.VatRegistered,
            true
        );

        return profile;
    }

    public IReadOnlyList<ExpenseEntry> GetExpenses() => expenses.OrderByDescending(expense => expense.ExpenseDate).ToList();

    public ExpenseEntry AddExpense(CreateExpenseRequest request)
    {
        var expense = new ExpenseEntry(
            Guid.NewGuid(),
            request.Category.Trim(),
            request.Description.Trim(),
            request.ProjectedAmount,
            request.ActualAmount,
            ParseTaxStatus(request.TaxStatus),
            request.HasReceipt,
            request.ExpenseDate
        );

        expenses.Add(expense);
        return expense;
    }

    public TaxEstimateSnapshot GetCurrentEstimate() => taxEstimateCalculator.Calculate(profile, expenses);

    private static ExpenseTaxStatus ParseTaxStatus(string taxStatus)
    {
        if (Enum.TryParse<ExpenseTaxStatus>(taxStatus, true, out var parsedStatus))
        {
            return parsedStatus;
        }

        return ExpenseTaxStatus.Personal;
    }
}
