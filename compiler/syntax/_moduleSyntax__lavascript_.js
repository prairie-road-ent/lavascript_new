import {
	assignSyntaxGraph__token_terminal
} from "../syntax-graph/assignSyntaxGraph.js"
import {
	makeSyntax__module
} from './module.js'
import { 
	makeSyntax__declaration_codeBlock,
	makeSyntax__codeBlock_body
} from './declaration_codeBlock.js'
import {
	makeSyntax__token_static
} from './token_static.js'
import {
	makeSyntax__statement_dataDeclaration
} from './statement_dataDeclaration.js'
import {
	makeSyntax__expression_literal
} from "./expression_literal.js"
import {
	makeSyntax__token_literal_string_doubleQuote
} from "./token_literal_string.js"

const _moduleSyntax__lavascript_ = 
	makeSyntax__module({
		syntax_key: 'lavascript_module',
		module_declarations: [
			makeSyntax__declaration_codeBlock({
				syntax_key: 'declaration_startBlock',
				declaration_keyword:
					makeSyntax__token_static({
						syntax_key: 'keyword_start',
						static_asciiString: 'start',
						token_updateSyntaxNodeResult:
							updateSyntaxNodeResult__keyword_start
					}),
				codeBlock_body: 
					makeSyntax__codeBlock_body({
						syntax_key: 'startBlock_body',
						body_statements: [
							makeSyntax__statement_dataDeclaration({
								syntax_key: 'startBlock_dataDeclaration',
								layer_insertNewSyntaxNode:
									insertNewSyntaxNode__startBlock_dataDeclaration,
								data_expressions: [
									makeSyntax__expression_literal({
										syntax_key: 'startBlock_dataDeclaration_literal',
										layer_insertNewSyntaxNode:
											insertNewSyntaxNode__startBlock_dataDeclaration_literal,
										expression_literal:
											makeSyntax__token_literal_string_doubleQuote({
												syntax_key: "data_literal_string_doubleQuote",
												token_updateSyntaxNodeResult:
													updateSyntaxNodeResult__literal_string
											})
									})
								]
							})
						]
					})
			})
		]
	})
	
function updateSyntaxNodeResult__keyword_start(
	parseState
) {
	parseState
		.currentSyntaxNodeResult
		.declaration_keyword =
			parseState
				.currentGraph
				.graph_syntax
				.static_asciiString
	parseState
		.currentSyntaxNodeResult
		.declaration_key =
			`codeBlock_${parseState.currentSyntaxNodeResult.declaration_keyword}`	
}

function insertNewSyntaxNode__startBlock_dataDeclaration(
	startBlockStatementsNodeResult,
	newDataDeclarationNode
) {
	startBlockStatementsNodeResult
		.push(
			newDataDeclarationNode
		)
}

function insertNewSyntaxNode__startBlock_dataDeclaration_literal(
	dataDeclarationNodeResult,
	newLiteralExpressionNode
)  {
	dataDeclarationNodeResult
		.data_value =
			newLiteralExpressionNode
}

function updateSyntaxNodeResult__literal_string(
	parseState
) {
	parseState
		.currentSyntaxNodeResult
		.literal_value =
			String
				.fromCharCode(
					...parseState
							.tokenAsciiCodes
				)
}

export {
	_moduleSyntax__lavascript_
}
