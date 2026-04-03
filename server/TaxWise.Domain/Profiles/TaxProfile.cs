namespace TaxWise.Domain.Profiles;

public sealed record TaxProfile(
    string FullName,
    string Occupation,
    string TaxpayerType,
    decimal AnnualIncome,
    bool VatRegistered,
    bool OnboardingComplete
);
