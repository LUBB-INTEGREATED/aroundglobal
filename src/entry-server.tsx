import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import type { PageData } from './lib/suppliers.ts';

export function render(pathname: string, data?: PageData): string {
  return renderToString(React.createElement(App, { initialPath: pathname, initialData: data }));
}
