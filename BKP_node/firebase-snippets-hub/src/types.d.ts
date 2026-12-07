declare module 'js-beautify' {
  export function js_beautify(
    source: string,
    options?: { indent_size?: number; space_in_empty_paren?: boolean }
  ): string;
  export function css_beautify(
    source: string,
    options?: { indent_size?: number }
  ): string;
  export function html_beautify(
    source: string,
    options?: { indent_size?: number }
  ): string;
}
