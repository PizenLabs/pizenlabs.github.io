import { Moon, Sun } from '@/lib/icons';
import { useTheme } from '@/lib/useTheme';

/**
 * Header control that swaps the site's token set between light and dark.
 *
 * `aria-checked` makes the state readable without re-focusing, so a button
 * whose accessible name mutates on activation is avoided. Both icons stay
 * mounted and cross-fade; the switch carries the semantics.
 */
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label="Dark theme"
      title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggle}
      className="icon-btn"
    >
      <span className="relative block h-3.5 w-3.5" aria-hidden="true">
        <Sun className="absolute inset-0 h-3.5 w-3.5 scale-100 transition duration-300 ease-out dark:scale-75 dark:opacity-0" />
        <Moon className="absolute inset-0 h-3.5 w-3.5 -scale-75 opacity-0 transition duration-300 ease-out dark:scale-100 dark:opacity-100" />
      </span>
    </button>
  );
}
