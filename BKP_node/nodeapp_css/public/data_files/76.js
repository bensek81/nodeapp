76

Tue Oct 12 2021 11:50:04 GMT+0000 (temps universel coordonné)

 Automatic.css - Card & Owl-Card Utility Classes

/*  CARD UTILITY CLASSES Default cards that pad and space content automatically. */: is(.card--l, .card--xl, .card--xxl) {
    padding: clamp(var (--pad - min) * .6 em, calc(var (--pad - min) * 1 rem + ((1 vw - (var (--vp - min) / 100) * 1 rem) * (100 * (var (--pad - max) -
            var (--pad - min)) / (var (--vp - max) -
            var (--vp - min))))),
        var (--pad - max) * .6 em);
}.card--xs {
    padding: calc((var (--base - space) *
        var (--space - adjust - mob - xs)) * .6 em);
}.card--s {
    padding: calc((var (--base - space) *
        var (--space - adjust - mob - s)) * .6 em);
}.card--m {
    padding: calc((var (--base - space) *
        var (--space - adjust - mob - m)) * .6 em);
}.card--l {
    --pad - min: calc(var (--base - space) *
        var (--space - adjust - mob - l));
    --pad - max: calc(var (--base - space) *
        var (--space - adjust - desk - l));
}.card--xl {
    --pad - min: calc(var (--base - space) *
        var (--space - adjust - mob - xl));
    --pad - max: calc(var (--base - space) *
        var (--space - adjust - desk - xl));
}.card--xxl {
    --pad - min: calc(var (--base - space) *
        var (--space - adjust - mob - xxl));
    --pad - max: calc(var (--base - space) *
        var (--space - adjust - desk - xxl));
}.owl - card--s {
    padding: calc((var (--base - space) *
        var (--space - adjust - mob - xs)) * .8 em);
}.owl - card--s > * + * {
    margin - top: calc((var (--base - space) *
        var (--space - adjust - mob - xs)) * .4 em);
}.owl - card--m {
    padding: calc((var (--base - space) *
        var (--space - adjust - mob - xs)) * 1 em);
}.owl - card--m > * + * {
    margin - top: calc((var (--base - space) *
        var (--space - adjust - mob - xs)) * .6 em);
}.owl - card--l {
    padding: calc((var (--base - space) *
        var (--space - adjust - mob - s)) * 1 em);
}.owl - card--l > * + * {
    margin - top: calc((var (--base - space) *
        var (--space - adjust - mob - s)) * .6 em);
}

