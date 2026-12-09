/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ThemeToggleProps {
  className?: string;
  id?: string;
}

export default function ThemeToggle({ className = '', id = 'theme-toggle' }: ThemeToggleProps) {
  const { toggleTheme } = useTheme();

  return (
    <button
      id={id}
      type="button"
      onClick={toggleTheme}
      aria-label="Switch color theme"
      title="Switch color theme"
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${className}`}
      suppressHydrationWarning
    >
      <Moon className="theme-icon-moon h-4 w-4" aria-hidden="true" />
      <Sun className="theme-icon-sun h-4 w-4" aria-hidden="true" />
    </button>
  );
}
