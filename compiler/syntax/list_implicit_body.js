
function makeSyntax__list_implicit_body({
	syntax_key,
	list_startDelimiter,
	list_endDelimiter,
	list_items
}) {
	return {
		__kind: 'Syntax_Base_Layer_List_Implicit_Body',
		// syntax_deriveLateralOptions:
		// 	deriveLateralOptions__list_implicit_body,
		syntax_key,
		list_startDelimiter,
		list_endDelimiter,
		list_items
	}
}

// function deriveLateralOptions__list_implicit_body({
// 	// TODO
// }) {
// 	
// }

export {
	makeSyntax__list_implicit_body
}
