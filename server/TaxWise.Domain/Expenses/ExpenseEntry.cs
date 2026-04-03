namespace TaxWise.Domain.Expenses;

public sealed record ExpenseEntry(
    Guid Id,
    string Category,
    string Description,
    decimal ProjectedAmount,
    decimal ActualAmount,
    ExpenseTaxStatus TaxStatus,
    bool HasReceipt,
    DateOnly ExpenseDate
);
