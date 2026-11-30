import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';

export function render(pathname: string): string {
  return renderToString(React.createElement(App, { initialPath: pathname }));
}
