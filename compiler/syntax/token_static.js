import { _asciiCodes__whitespace_ } from "../ascii.js"
import {
	_tokenMapColumnTemplate_,
	handleLateralTokenMapOption__token_normal
} from "../syntax-graph/getLateralTokenMap.js"
import {
	_TokenMapAction__tokenError_,
	_TokenMapAction__skipGlyph_,
	_TokenMapAction__nextGlyph_,
	_TokenMapAction__newToken_,
	_TokenMapAction__startLayer_,
	_TokenMapAction__finishLayer_,
	getActionCodeData,
	getActionCodeBaseValue,
	mapTokenMapActionHandlersToArray
} from "../syntax-graph/TokenMapAction.js"

function makeSyntax__token_static({
	syntax_key,
	static_asciiString,
	token_updateSyntaxNodeResult
}) {
	return {
		__kind: "Syntax_Token_Static",
		token_handleLateralTokenMapOption:
			handleLateralTokenMapOption__token_normal,
		token_pushInitialAsciiCodes:
			pushInitialAsciiCodes__static,
		token_spreadTokenOnMap:
			spreadTokenOnMap__static,
		syntax_key,
		static_asciiString,
		token_updateSyntaxNodeResult
	}
}

function pushInitialAsciiCodes__static({
  terminalAsciiCodesResult,
  selfSyntax
}) {
  terminalAsciiCodesResult
  	.push(
    	selfSyntax
     		.static_asciiString
        .charCodeAt(0)
    )
}

function spreadTokenOnMap__static({
	selfSyntax,
	tokenMapResult,
	optionGraph,
	optionGraphIndex
}) {
	const spreadState = {
		glyphIndex: 0,
	  glyphAsciiCode: null,
	  glyphActionCode: null,
	  actionCodeBaseValue: null,
	  tokenMapColumnOffset: 0,
	  tokenMapGlyphIndex: null
	}
	while (
		spreadState
			.glyphIndex 
		< selfSyntax
				.static_asciiString
				.length
	) {
		spreadState
			.glyphAsciiCode = 
				selfSyntax
		    	.static_asciiString
		      .charCodeAt(
		      	spreadState
		      		.glyphIndex
		      )
		spreadState
			.tokenMapGlyphIndex = 
				spreadState
					.glyphAsciiCode 
				+ spreadState
						.tokenMapColumnOffset
		spreadState
			.glyphActionCode = 
				tokenMapResult[
					spreadState
						.tokenMapGlyphIndex
				]
		spreadState
			.actionCodeBaseValue = 
				getActionCodeBaseValue(
		    	spreadState
		    		.glyphActionCode
		    )
		_tokenMapActions__handleSpreadToken__token_static__nextGlyph_[
			spreadState
				.actionCodeBaseValue
		](
			spreadState,
			tokenMapResult
		)
		spreadState
			.glyphIndex = 
				spreadState
					.glyphIndex 
				+ 1
	}
	const initialPostfixTokenMapColumnOffset = 
		spreadState
			.tokenMapColumnOffset
	spreadState
		.tokenMapColumnOffset = 
			tokenMapResult
				.length
	tokenMapResult
		.push(
			..._tokenMapColumnTemplate_
		)
	_asciiCodes__whitespace_
		.forEach((
			somePostfixAsciiCode
		) => {
	  	spreadState
	  		.glyphAsciiCode = 
	  			somePostfixAsciiCode
	    // optimistically write skipGlyph codes
	    tokenMapResult[
	    	spreadState
	    		.glyphAsciiCode 
	    	+ initialPostfixTokenMapColumnOffset
	    ] = 
	    	_TokenMapAction__skipGlyph_
	      	.skipGlyph_getTokenMapActionCode({
	        	selfTokenMapColumnOffset: 
	        		initialPostfixTokenMapColumnOffset,
	      	})
	   	tokenMapResult[
	    	spreadState
	    		.glyphAsciiCode 
	    	+ spreadState
	    			.tokenMapColumnOffset
	   	] = 
	   		_TokenMapAction__skipGlyph_
	      	.skipGlyph_getTokenMapActionCode({
	        	selfTokenMapColumnOffset: 
	        		spreadState
	        			.tokenMapColumnOffset
	       	})
		})
	console.log(111)
	console.log(optionGraph.child_getTerminalAsciiCodes)
	const terminalAsciiCodes =
		optionGraph
			.child_getTerminalAsciiCodes({
				selfGraph:
					optionGraph
			})
	console.log(222)
	terminalAsciiCodes
		.forEach((
			someTerminalAsciiCode
		) => {
	  	spreadState
	   		.glyphAsciiCode = 
	   			someTerminalAsciiCode
	    tokenMapResult[
	    	spreadState
	    		.glyphAsciiCode 
	    	+ initialPostfixTokenMapColumnOffset
	   	] = 
	   		optionGraph
	      	.child_getTerminalTokenMapActionCode({
	        	optionGraphIndex
	        })
	  	tokenMapResult[
	    	spreadState
	    		.glyphAsciiCode 
	    	+ spreadState
	    			.tokenMapColumnOffset
	  	] = 
	  		optionGraph
	      	.child_getTerminalTokenMapActionCode({
	        	optionGraphIndex
	        })
		})
}

const _tokenMapActions__handleSpreadToken__token_static__nextGlyph_ = 
	mapTokenMapActionHandlersToArray({
		[
			_TokenMapAction__tokenError_
				.action_baseValue
		]: handleSpreadToken__token_static__nextGlyph__encodeNextGlyphActionInNewColumn,
		[
			_TokenMapAction__skipGlyph_
				.action_baseValue
		]: handleSpreadToken__token_static__nextGlyph__setNextTokenMapColumnOffset,
		[
			_TokenMapAction__nextGlyph_
				.action_baseValue
		]: handleSpreadToken__token_static__nextGlyph__setNextTokenMapColumnOffset,
		[
			_TokenMapAction__newToken_
				.action_baseValue
		]: handleSpreadToken__token_static__nextGlyph__error,
		[
			_TokenMapAction__startLayer_
				.action_baseValue
		]: handleSpreadToken__token_static__nextGlyph__error,
		[
			_TokenMapAction__finishLayer_
				.action_baseValue
		]: handleSpreadToken__token_static__nextGlyph__error
	})

function handleSpreadToken__token_static__nextGlyph__encodeNextGlyphActionInNewColumn(
  spreadState,
  tokenMapResult
) {
  spreadState
    .tokenMapColumnOffset = 
    	tokenMapResult
    		.length
  tokenMapResult
    .push(
    	..._tokenMapColumnTemplate_
    )
  tokenMapResult[
  	spreadState
  		.tokenMapGlyphIndex
  ] = 
 		_TokenMapAction__nextGlyph_
   		.nextGlyph_getTokenMapActionCode({
      	nextGlyphTokenMapColumnOffset: 
      		spreadState
        		.tokenMapColumnOffset
    	})
}

function handleSpreadToken__token_static__nextGlyph__setNextTokenMapColumnOffset(
  spreadState
) {
  spreadState
    .tokenMapColumnOffset = 
    	getActionCodeData(
      	spreadState
      		.glyphActionCode
    	)
}

function handleSpreadToken__token_static__nextGlyph__error() {
  throw "handleSpreadToken__token_static__nextGlyph__error"
}

function updateSyntaxNodeResult__noOperation() {}

export {
	makeSyntax__token_static,
	updateSyntaxNodeResult__noOperation
}
