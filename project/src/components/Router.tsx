import React, { Suspense, lazy } from 'react';

interface RouterProps {
  currentPage: string;
}

const pageComponents: { [key: string]: React.LazyExoticComponent<React.FC> } = {
  home: lazy(() => import('../pages/HomePage')),
  categories: lazy(() => import('../pages/BrowseCategoriesPage')),
  'browse-categories': lazy(() => import('../pages/BrowseCategoriesPage')),
  'live-cams': lazy(() => import('../pages/LiveCamsPage')),
  'live-streams': lazy(() => import('../pages/LiveStreamsPage')),
  livestream: lazy(() => import('./LiveStreamPage')),
  creators: lazy(() => import('../pages/CreatorHubPage')),
  'top-creators': lazy(() => import('../pages/CreatorHubPage')),
  premium: lazy(() => import('../pages/PremiumPage')),
  'premium-content': lazy(() => import('../pages/PremiumContentPage')),
  'new-releases': lazy(() => import('../pages/NewReleasesPage')),
  search: lazy(() => import('../pages/SearchPage')),
  'user-profile': lazy(() => import('../pages/UserProfilePage')),
  'account-settings': lazy(() => import('../pages/AccountSettingsPage')),
  'creator-settings': lazy(() => import('../pages/CreatorSettingsPage')),
  'upgrade-creator': lazy(() => import('../pages/UpgradeCreatorPage')),
  'help-center': lazy(() => import('../pages/HelpCenterPage')),
  'contact-us': lazy(() => import('../pages/ContactUsPage')),
  'safety-center': lazy(() => import('../pages/SafetyCenterPage')),
  'report-content': lazy(() => import('../pages/ReportContentPage')),
  'community-guidelines': lazy(() => import('../pages/CommunityGuidelinesPage')),
  'creator-hub': lazy(() => import('../pages/CreatorHubPage')),
  'upload-content': lazy(() => import('../pages/UploadContentPage')),
  monetization: lazy(() => import('../pages/MonetizationPage')),
  analytics: lazy(() => import('../pages/AnalyticsPage')),
  'creator-support': lazy(() => import('../pages/CreatorSupportPage')),
  'privacy-policy': lazy(() => import('../pages/PrivacyPolicyPage')),
  'terms-of-service': lazy(() => import('../pages/TermsOfServicePage')),
  dmca: lazy(() => import('../pages/DMCAPage')),
  'compliance-2257': lazy(() => import('../pages/Compliance2257Page')),
  'cookie-policy': lazy(() => import('../pages/CookiePolicyPage')),
  settings: lazy(() => import('../pages/SettingsPage')),
  'sign-in': lazy(() => import('../pages/SignInPage')),
  'sign-up': lazy(() => import('../pages/SignUpPage')),
};

const Router: React.FC<RouterProps> = ({ currentPage }) => {
  const PageComponent = pageComponents[currentPage] || pageComponents['home'];

  return (
    <Suspense fallback={<div className="text-white p-4">Loading...</div>}>
      <PageComponent />
    </Suspense>
  );
};

export default Router;
