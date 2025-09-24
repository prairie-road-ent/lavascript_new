import {
	assignSyntaxGraph__module
} from '../syntax-graph/assignSyntaxGraph.js'
import {
	_null__uninitialized_
} from '../general.js'
import {
	_asciiCodes__whitespace_
} from '../ascii.js'
import {
	_tokenMapColumnTemplate_
} from '../syntax-graph/getLateralTokenMap.js'
import {
	_TokenMapAction__skipGlyph_
} from '../syntax-graph/TokenMapAction.js'

function makeSyntax__module({
	syntax_key,
	module_declarations
}) {
	return {
		__kind: 'Syntax_Base_Module',
		syntax_key,
		module_declarations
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
			getLateralTokenMap__module({
				moduleLateralGraphOptions:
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

function getLateralTokenMap__module({
	moduleLateralGraphOptions
}) {
	const tokenMapResult = [
		..._tokenMapColumnTemplate_
	]
	_asciiCodes__whitespace_
		.forEach((
			someWhitespaceAsciiCode
		) => {
	  	tokenMapResult[
	  		someWhitespaceAsciiCode
	  	] = 
	  		_TokenMapAction__skipGlyph_
	      	.skipGlyph_getTokenMapActionCode({
	        	selfTokenMapColumnOffset: 0
	       	})
	 	})
	moduleLateralGraphOptions
		.forEach((
			someDeclarationGraph,
			declarationGraphIndex
		) => {
			someDeclarationGraph
				.child_leadingTokenGraph
				.graph_syntax
				.token_spreadTokenOnMap({
					tokenMapResult,					
					associatedOptionGraph:
						someDeclarationGraph,
					associatedOptionIndex:
						declarationGraphIndex,
					selfSyntax:
						someDeclarationGraph
							.child_leadingTokenGraph
							.graph_syntax
				})
		})
	return tokenMapResult
}

export {
	makeSyntax__module,
	getSyntaxGraph__module
}
