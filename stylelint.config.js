// stylelint's standard scss rules, for the stylesheets and for the styles inside components
export default {
	extends: ['stylelint-config-standard-scss', 'stylelint-config-html/astro'],
	rules: {
		'selector-class-pattern': null,
		// Astro's own way to reach an element of a child component
		'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global'] }],
		// font names are written as their makers write them
		'value-keyword-case': ['lower', { ignoreProperties: ['font', 'font-family', '/^--/'] }],
		// Safari before 18 knows the blur behind the navigation bar only with the prefix
		'property-no-vendor-prefix': [true, { ignoreProperties: ['backdrop-filter'] }],
		// a component's plain layout comes first and its motion after it, whatever the selectors weigh
		'no-descending-specificity': null
	}
}
