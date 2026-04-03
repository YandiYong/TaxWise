using Microsoft.AspNetCore.Mvc;
using TaxWise.Application.Contracts;

namespace TaxWise.Api.Controllers;

[ApiController]
[Route("api/dashboard")]
public sealed class DashboardController : ControllerBase
{
    private readonly ITaxWorkspaceService taxWorkspaceService;

    public DashboardController(ITaxWorkspaceService taxWorkspaceService)
    {
        this.taxWorkspaceService = taxWorkspaceService;
    }

    [HttpGet]
    public ActionResult<DashboardSummaryResponse> GetSummary()
    {
        var profile = taxWorkspaceService.GetProfile();
        var estimate = taxWorkspaceService.GetCurrentEstimate();
        var complianceScore = (profile.OnboardingComplete ? 45 : 0) + (profile.AnnualIncome > 0 ? 20 : 0);

        if (estimate.ExpenseCount == 0)
        {
            complianceScore += 10;
        }
        else
        {
            complianceScore += (int)Math.Round(((double)(estimate.ExpenseCount - estimate.MissingReceiptCount) / estimate.ExpenseCount) * 35d);
        }

        return Ok(new DashboardSummaryResponse(
            profile.FullName,
            profile.Occupation,
            profile.TaxpayerType,
            complianceScore,
            estimate.ExpenseCount,
            estimate.MissingReceiptCount,
            estimate.TaxableIncome,
            estimate.AnnualTaxEstimate,
            estimate.ProvisionalPayment
        ));
    }
}
