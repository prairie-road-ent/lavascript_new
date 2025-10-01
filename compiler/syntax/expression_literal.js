import {
	_null__uninitialized_
} from "../general.js"
import {
	assignSyntaxGraph__layer_terminal,
	assignSyntaxGraph__token_terminal
} from "../syntax-graph/assignSyntaxGraph.js"
import {
	makeSyntax__token_literal_string_doubleQuote
} from "./token_literal_string.js"

function makeSyntax__expression_literal({
	syntax_key,
	expression_literal,
	layer_insertNewSyntaxNode
}) {
	return {
		__kind: "Syntax_Expression_Literal",
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__expression_literal,
		expression_deriveLateralGraphOptions:
			deriveLateralGraphOptions__expression_literal,
		syntax_key,
		expression_literal,
		layer_insertNewSyntaxNode
	}
}

function makeSyntaxNodeResult__expression_literal() {
	return {
		__kind: "SyntaxNode_Expression_Literal",
		literal_value:
			_null__uninitialized_
	}
}

function deriveLateralGraphOptions__expression_literal({
	precedingLateralGraphOptionsResult,
	selfSyntax
}) {
	precedingLateralGraphOptionsResult
		.push(
			assignSyntaxGraph__layer_terminal({
				selfGraphResult: {},
				graph_syntax:
					selfSyntax,
				layer_entryTokenGraph:
					assignSyntaxGraph__token_terminal({
						selfGraphResult: {},
						graph_syntax:
							selfSyntax
								.expression_literal
					})
			})
		)
}

export {
	makeSyntax__expression_literal	
}
