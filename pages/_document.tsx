import Document, { Html, Head, Main, NextScript } from 'next/document';

class MyDocument extends Document {
  render() {
    return (
      <Html lang="id">
        <Head />
        <body className="bg-[#0B0F16]">
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument;
