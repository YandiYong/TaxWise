import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TaxwiseStore } from '../../state/taxwise.store';

export const onboardingGuard: CanActivateFn = () => {
  const router = inject(Router);
  const store = inject(TaxwiseStore);

  if (store.profile().onboardingComplete) {
    return true;
  }

  return router.createUrlTree(['/onboarding']);
};
