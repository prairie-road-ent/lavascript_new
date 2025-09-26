import {
	makeSyntax__list_implicit_body
} from './list_implicit_body.js'
import {
	makeSyntax__token_static
} from './token_static.js'
import {
	_null__irrelevant_,
	_null__uninitialized_
} from '../general.js'
import {
	assignSyntaxGraph__layer_terminal,
	assignSyntaxGraph__token_forward,
	assignSyntaxGraph__token_terminal
} from '../syntax-graph/assignSyntaxGraph.js'
import {
	_terminalLateralTokenMap_,
	getLateralTokenMap__forward
} from '../syntax-graph/getLateralTokenMap.js'

function makeSyntax__declaration_codeBlock({
	syntax_key,
	declaration_keyword,
	codeBlock_body
}) {
	return {
		__kind: 'Syntax_Base_Layer_Declaration_CodeBlock',
		declaration_deriveLateralOptions:
			deriveLateralOptions__declaration_codeBlock,
		syntax_key,
		declaration_keyword,
		codeBlock_body
	}
}

function deriveLateralOptions__declaration_codeBlock({
	declarationSyntax,
	moduleSyntaxGraph,
	moduleLateralGraphOptionsResult
}) {
	moduleLateralGraphOptionsResult
		.push(
			assignSyntaxGraph__layer_terminal({
				selfGraphResult: {},
				graph_syntax:
					declarationSyntax,
				layer_returnGraph: 
					moduleSyntaxGraph,
				layer_entryTokenGraph:
					getEntryTokenGraph__declaration_codeBlock({
						declarationSyntax
					})
			})
		)
}

function getEntryTokenGraph__declaration_codeBlock({
	declarationSyntax
}) {
	const keywordGraphResult =
		assignSyntaxGraph__token_forward({
			selfGraphResult: {},
			graph_syntax:
				declarationSyntax
					.declaration_keyword,
			graph_lateralGraphOptions: 
				getLateralGraphOptions__codeBlock_keyword({
					codeBlockBodySyntax:
						declarationSyntax
							.codeBlock_body
				}),
			graph_lateralTokenMap:
				_null__uninitialized_,
		})
	keywordGraphResult
		.graph_lateralTokenMap =
			getLateralTokenMap__forward({		
				selfLateralGraphOptions:
					keywordGraphResult
						.graph_lateralGraphOptions
			})
	return keywordGraphResult
}
 
function getLateralGraphOptions__codeBlock_keyword({
	codeBlockBodySyntax
}) {
	const codeBlockBodyGraphResult = {}
	return [
		assignSyntaxGraph__layer_terminal({
			selfGraphResult: 
				codeBlockBodyGraphResult,
			layer_returnGraph: 
				codeBlockBodyGraphResult,
			graph_syntax: 
				codeBlockBodySyntax,
			layer_entryTokenGraph:
				getEntryTokenGraph__codeBlock_body({
					codeBlockBodySyntax
				})
		})	
	]
}

function makeSyntax__codeBlock_body({
	syntax_key,
	list_items
}) {
	return makeSyntax__list_implicit_body({
		list_startDelimiter:
			makeSyntax__token_static({
				syntax_key: 'codeBlock_startDelimiter',
				static_asciiString: '{'
			}),
		list_endDelimiter:
			makeSyntax__token_static({
				syntax_key: 'codeBlock_endDelimiter',
				static_asciiString: '}'
			}),
		syntax_key,
		list_items
	})
}

function getEntryTokenGraph__codeBlock_body({
	codeBlockBodySyntax
}) {
	const startDelimiterGraphResult =
		assignSyntaxGraph__token_forward({
			selfGraphResult: {},
			graph_syntax:
				codeBlockBodySyntax
					.list_startDelimiter,
			graph_lateralGraphOptions:
				getLateralGraphOptions__body_startDelimiter({
					codeBlockBodySyntax
				}),
			graph_lateralTokenMap:
				_null__uninitialized_,
		})
	startDelimiterGraphResult
		.graph_lateralTokenMap =
			getLateralTokenMap__body_startDelimiter({
				// TODO
			})
	return startDelimiterGraphResult
}

function getLateralGraphOptions__body_startDelimiter({
	codeBlockBodySyntax
}) {
	const endDelimiterGraphResult = 
		assignSyntaxGraph__token_terminal({
			selfGraphResult: {},
			graph_syntax:
				codeBlockBodySyntax
					.list_endDelimiter,
		})
	const startDelimiterLateralGraphOptionsResult = [
		endDelimiterGraphResult
	]
	codeBlockBodySyntax
		.list_items
		.forEach((
			someListItemSyntax
		) => {
			// TODO 
		})
	return startDelimiterLateralGraphOptionsResult
}

function getLateralTokenMap__body_startDelimiter({
	// TODO
}) {
	return null //  TODO
}

export {
	makeSyntax__declaration_codeBlock,
	makeSyntax__codeBlock_body
}
