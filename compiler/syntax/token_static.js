
function makeSyntax__token_static({
	syntax_key,
	static_asciiString
}) {
	return {
		__kind: 'Syntax_Token_Static',
		// syntax_deriveLateralOptions:
		// 	deriveLateralOptions__token_static,
		syntax_key,
		static_asciiString,
	}
}

// function deriveLateralOptions__token_static({
// 	// TODO
// }) {
// 	
// }

export {
	makeSyntax__token_static,
}
