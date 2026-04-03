using Microsoft.AspNetCore.Mvc;
using TaxWise.Application.Contracts;

namespace TaxWise.Api.Controllers;

[ApiController]
[Route("api/onboarding")]
public sealed class OnboardingController : ControllerBase
{
    private readonly ITaxWorkspaceService taxWorkspaceService;

    public OnboardingController(ITaxWorkspaceService taxWorkspaceService)
    {
        this.taxWorkspaceService = taxWorkspaceService;
    }

    [HttpGet]
    public ActionResult<TaxProfileResponse> GetProfile()
    {
        return Ok(TaxProfileResponse.FromDomain(taxWorkspaceService.GetProfile()));
    }

    [HttpPut]
    public ActionResult<TaxProfileResponse> SaveProfile([FromBody] SaveTaxProfileRequest request)
    {
        var profile = taxWorkspaceService.SaveProfile(request);
        return Ok(TaxProfileResponse.FromDomain(profile));
    }
}
