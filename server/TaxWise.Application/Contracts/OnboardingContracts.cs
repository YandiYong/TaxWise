using TaxWise.Domain.Profiles;

namespace TaxWise.Application.Contracts;

public sealed record SaveTaxProfileRequest(
    string FullName,
    string Occupation,
    string TaxpayerType,
    decimal AnnualIncome,
    bool VatRegistered
);

public sealed record TaxProfileResponse(
    string FullName,
    string Occupation,
    string TaxpayerType,
    decimal AnnualIncome,
    bool VatRegistered,
    bool OnboardingComplete
)
{
    public static TaxProfileResponse FromDomain(TaxProfile profile) =>
        new(
            profile.FullName,
            profile.Occupation,
            profile.TaxpayerType,
            profile.AnnualIncome,
            profile.VatRegistered,
            profile.OnboardingComplete
        );
}
