
function makeSyntax__list_implicit_body({
	syntax_key,
	layer_insertNewSyntaxNode,
	list_startDelimiter,
	list_endDelimiter,
	list_items
}) {
	return {
		__kind: 'Syntax_List_Implicit_Body',
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__list_implicit_body,
		syntax_key,
		layer_insertNewSyntaxNode,
		list_startDelimiter,
		list_endDelimiter,
		list_items,
	}
}

function makeSyntaxNodeResult__list_implicit_body() {
	return []
}

export {
	makeSyntax__list_implicit_body
}
