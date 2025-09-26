import {
	assignSyntaxGraph__module
} from '../syntax-graph/assignSyntaxGraph.js'
import {
	_null__uninitialized_
} from '../general.js'
import {
	getLateralTokenMap__forward
} from '../syntax-graph/getLateralTokenMap.js'

function makeSyntax__module({
	syntax_key,
	module_declarations
}) {
	return {
		__kind: 'Syntax_Module',
		base_makeSyntaxNodeResult:
			makeSyntaxNodeResult__module,
		syntax_key,
		module_declarations
	}
}

function makeSyntaxNodeResult__module() {
	return {
		__kind: 'SyntaxNode_Module',
		module_declarations: {}
	}
}

function getSyntaxGraph__module({
	moduleSyntax
}) {
	const moduleSyntaxGraphResult =
		assignSyntaxGraph__module({
			selfGraphResult: {},
			graph_syntax: 
				moduleSyntax,
			graph_lateralGraphOptions:
				_null__uninitialized_,
			graph_lateralTokenMap:
				_null__uninitialized_
		})
	moduleSyntaxGraphResult
		.graph_lateralGraphOptions =
			getLateralGraphOptions__module({
				moduleSyntax,
				moduleSyntaxGraphResult
			})
	moduleSyntaxGraphResult
		.graph_lateralTokenMap =
			getLateralTokenMap__forward({
				selfLateralGraphOptions:
					moduleSyntaxGraphResult
						.graph_lateralGraphOptions
			})
	return moduleSyntaxGraphResult
}

function getLateralGraphOptions__module({
	moduleSyntax,
	moduleSyntaxGraphResult
}) {
	const moduleLateralGraphOptionsResult = []
	moduleSyntax
		.module_declarations
		.forEach((
			someDeclarationSyntax
		) => {
			someDeclarationSyntax
				.declaration_deriveLateralOptions({
					moduleLateralGraphOptionsResult,
					declarationSyntax:
						someDeclarationSyntax,
					moduleSyntaxGraph:
						moduleSyntaxGraphResult						
				})	
		})
	return moduleLateralGraphOptionsResult
}

export {
	makeSyntax__module,
	getSyntaxGraph__module
}
