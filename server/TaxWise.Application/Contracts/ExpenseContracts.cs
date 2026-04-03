using TaxWise.Domain.Expenses;

namespace TaxWise.Application.Contracts;

public sealed record CreateExpenseRequest(
    string Category,
    string Description,
    decimal ProjectedAmount,
    decimal ActualAmount,
    string TaxStatus,
    bool HasReceipt,
    DateOnly ExpenseDate
);

public sealed record ExpenseResponse(
    Guid Id,
    string Category,
    string Description,
    decimal ProjectedAmount,
    decimal ActualAmount,
    string TaxStatus,
    bool HasReceipt,
    DateOnly ExpenseDate
)
{
    public static ExpenseResponse FromDomain(ExpenseEntry entry) =>
        new(
            entry.Id,
            entry.Category,
            entry.Description,
            entry.ProjectedAmount,
            entry.ActualAmount,
            entry.TaxStatus.ToString(),
            entry.HasReceipt,
            entry.ExpenseDate
        );
}
