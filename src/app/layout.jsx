
"use client";
import React from "react";

import "./globals.css";

export default function RootLayout({ children }) {
  React.useEffect(() => {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, []);
  return (
    <html lang="en">
      <head>
        <title>Braces.ai</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
