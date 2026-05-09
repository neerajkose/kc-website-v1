import Document, { Head, Html, Main, NextScript } from 'next/document'

const THEME_STORAGE_KEY = 'kc_theme'
const LANG_STORAGE_KEY = 'kc_lang'

function setInitialMode() {
  const code = `
  (function() {
    try {
      var theme = localStorage.getItem('${THEME_STORAGE_KEY}') || 'light';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
    try {
      var lang = localStorage.getItem('${LANG_STORAGE_KEY}') || 'en';
      document.documentElement.setAttribute('lang', lang);
    } catch (e) {
      document.documentElement.setAttribute('lang', 'en');
    }
  })();
  `
  return code
}

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.svg" />
          <script dangerouslySetInnerHTML={{ __html: setInitialMode() }} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

