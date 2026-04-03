using Microsoft.Extensions.DependencyInjection;
using TaxWise.Application.Contracts;
using TaxWise.Application.Tax;
using TaxWise.Infrastructure.State;
using TaxWise.Infrastructure.Tax;

namespace TaxWise.Infrastructure;

public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddTaxWiseInfrastructure(this IServiceCollection services)
    {
        services.AddSingleton<ITaxEstimateCalculator, SouthAfricaTaxEstimateCalculator>();
        services.AddSingleton<ITaxWorkspaceService, InMemoryTaxWorkspaceService>();

        return services;
    }
}
