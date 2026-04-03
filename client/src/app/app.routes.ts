import { Routes } from '@angular/router';
import { onboardingGuard } from './core/guards/onboarding.guard';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { ExpensesPageComponent } from './features/expenses/expenses-page.component';
import { OnboardingPageComponent } from './features/onboarding/onboarding-page.component';

export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		redirectTo: 'onboarding'
	},
	{
		path: 'onboarding',
		component: OnboardingPageComponent
	},
	{
		path: 'dashboard',
		component: DashboardPageComponent,
		canActivate: [onboardingGuard]
	},
	{
		path: 'expenses',
		component: ExpensesPageComponent,
		canActivate: [onboardingGuard]
	},
	{
		path: '**',
		redirectTo: 'onboarding'
	}
];
