import React from 'react';
import Layout from '@theme-original/Layout';
import CookieConsentBanner from '../components/CookieConsent';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function LayoutWithCookieConsent(props) {
  const location = useLocation();
  const searchPath = useBaseUrl('/search');
  const isSearchPage = location.pathname.replace(/\/$/, '') === searchPath;

  return (
    <>
      {isSearchPage && (
        <Head>
          <meta name="robots" content="noindex, follow" />
        </Head>
      )}
      <Layout {...props} />
      <CookieConsentBanner />
    </>
  );
}