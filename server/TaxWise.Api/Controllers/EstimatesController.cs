using Microsoft.AspNetCore.Mvc;
using TaxWise.Application.Contracts;

namespace TaxWise.Api.Controllers;

[ApiController]
[Route("api/estimates")]
public sealed class EstimatesController : ControllerBase
{
    private readonly ITaxWorkspaceService taxWorkspaceService;

    public EstimatesController(ITaxWorkspaceService taxWorkspaceService)
    {
        this.taxWorkspaceService = taxWorkspaceService;
    }

    [HttpGet("current")]
    public ActionResult<EstimateResponse> GetCurrentEstimate()
    {
        return Ok(EstimateResponse.FromDomain(taxWorkspaceService.GetCurrentEstimate()));
    }
}
