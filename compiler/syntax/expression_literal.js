import {
	_null__uninitialized_
} from "../general.js"

function makeSyntax__expression_literal({
	syntax_key,
	literal_value,
	layer_insertNewSyntaxNode,
	expression_deriveLateralGraphOptions
}) {
	return {
		__kind: "Syntax_Expression_Literal",
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__expression_literal,
		syntax_key,
		literal_value,
		layer_insertNewSyntaxNode,
		expression_deriveLateralGraphOptions
	}
}

function makeSyntaxNodeResult__expression_literal() {
	return {
		__kind: "SyntaxNode_Expression_Literal",
		literal_kind:
			_null__uninitialized_,
		literal_value:
			_null__uninitialized_
	}
}

export {
	makeSyntax__expression_literal	
}
