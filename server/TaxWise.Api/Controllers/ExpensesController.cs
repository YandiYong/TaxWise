using Microsoft.AspNetCore.Mvc;
using TaxWise.Application.Contracts;

namespace TaxWise.Api.Controllers;

[ApiController]
[Route("api/expenses")]
public sealed class ExpensesController : ControllerBase
{
    private readonly ITaxWorkspaceService taxWorkspaceService;

    public ExpensesController(ITaxWorkspaceService taxWorkspaceService)
    {
        this.taxWorkspaceService = taxWorkspaceService;
    }

    [HttpGet]
    public ActionResult<IReadOnlyCollection<ExpenseResponse>> GetExpenses()
    {
        var expenses = taxWorkspaceService.GetExpenses().Select(ExpenseResponse.FromDomain).ToArray();
        return Ok(expenses);
    }

    [HttpPost]
    public ActionResult<ExpenseResponse> AddExpense([FromBody] CreateExpenseRequest request)
    {
        var expense = taxWorkspaceService.AddExpense(request);
        return Ok(ExpenseResponse.FromDomain(expense));
    }
}
