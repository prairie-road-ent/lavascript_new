import {
	_null__uninitialized_
} from "../general.js"
import {
	_AsciiMap__glyphCodes_,
  _asciiCodes__validSource_,
  _asciiCodes__whitespace_
} from "../ascii.js"
import {
	_TokenMapAction__tokenError_,
	_TokenMapAction__skipGlyph_,
	_TokenMapAction__nextGlyph_,
	_TokenMapAction__newToken_,
	_TokenMapAction__startLayer_,
	_TokenMapAction__finishLayer_,
	getActionCodeBaseValue,
	mapTokenMapActionHandlersToArray
} from './TokenMapAction.js'
import {
	_asciiCodes__initialAsciiCodes_dataFunctionName_,
	_asciiCodes__bodyAsciiCodes_dataFunctionName_
} from '../syntax/token_dataFunctionName.js'

const _tokenMapColumnTemplate_ = 
	new Uint32Array(
  	Object
  		.keys(
  			_AsciiMap__glyphCodes_
  		).length
	)

function getLateralTokenMap__forward({
	selfLateralGraphOptions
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
	let currentGraphOptionIndex = 0
	let currentGraphOption = 
		_null__uninitialized_
	const dataFunctionNameGraphAggragationResult =
		makeGraphAggragationResult_dataFunctionName()
	while (
		currentGraphOptionIndex
		< selfLateralGraphOptions
				.length
	) {
		currentGraphOption =
			selfLateralGraphOptions[
				currentGraphOptionIndex
			]
		currentGraphOption
			.child_leadingTokenGraph
			.graph_syntax
			.token_handleLateralTokenMapOption({
				tokenMapResult,
				dataFunctionNameGraphAggragationResult,
				optionGraph:
					currentGraphOption,
				optionGraphIndex:
					currentGraphOptionIndex
			})
		currentGraphOptionIndex =
			currentGraphOptionIndex 
			+ 1
	}
	dataFunctionNameGraphAggragationResult
		.aggragation_spreadOnTokenMap({
			tokenMapResult,
			selfAggragation:
				dataFunctionNameGraphAggragationResult	
		})
	return tokenMapResult
}

function handleLateralTokenMapOption__token_static({
	tokenMapResult,
	optionGraph,
	optionGraphIndex
}) {
	optionGraph
		.child_leadingTokenGraph
		.graph_syntax
		.static_spreadTokenOnMap({
			tokenMapResult,					
			optionGraph,
			optionGraphIndex,
			selfSyntax:
				optionGraph
					.child_leadingTokenGraph
					.graph_syntax
		})
}


function handleLateralTokenMapOption__token_literal({
	tokenMapResult,
	optionGraph,
	optionGraphIndex
}) {
	optionGraph
		.child_leadingTokenGraph
		.graph_syntax
		.literal_spreadTokenOnMap({
			tokenMapResult,					
			optionGraph,
			optionGraphIndex,
			selfSyntax:
				optionGraph
					.child_leadingTokenGraph
					.graph_syntax
		})
}

function handleLateralTokenMapOption__token_dataFunctionName({
	dataFunctionNameGraphAggragationResult,
	optionGraph,
	optionGraphIndex
}) {
	dataFunctionNameGraphAggragationResult
		.aggragation_spreadOnTokenMap =
			spreadGraphAggragationOnTokenMap__dataFunctionName
	const optionTerminalAsciiCodes =
		optionGraph
			.child_leadingTokenGraph
			.child_getTerminalAsciiCodes({
				selfGraph:
					optionGraph
						.child_leadingTokenGraph
			})
	optionTerminalAsciiCodes
		.forEach((
			someOptionTerminalAsciiCode
		) => {
			const existingActionCode =
				dataFunctionNameGraphAggragationResult
					.aggragation_terminalActionCodes[
						someOptionTerminalAsciiCode
					]
			const existingActionCodeBaseValue =
				getActionCodeBaseValue(
					existingActionCode
				)
			_tokenMapActions__updateDataFunctionNameTerminalTokenMapCode_[
				existingActionCodeBaseValue
			](
				dataFunctionNameGraphAggragationResult,
				optionGraph,
				optionGraphIndex,
				someOptionTerminalAsciiCode
			)
		})
}

function makeGraphAggragationResult_dataFunctionName() {
	return {
		__kind: 'GraphAggragation_DataFunctionName',
		aggragation_initialAsciiCodes:
			_asciiCodes__initialAsciiCodes_dataFunctionName_,
		aggragation_bodyAsciiCodes:
			_asciiCodes__bodyAsciiCodes_dataFunctionName_,
		aggragation_spreadOnTokenMap:
			spreadGraphAggragationOnTokenMap__noOperation,
		aggragation_terminalActionCodes: [
			..._tokenMapColumnTemplate_
		]
	}
}

const _tokenMapActions__updateDataFunctionNameTerminalTokenMapCode_ =
	mapTokenMapActionHandlersToArray({
		[
			_TokenMapAction__tokenError_
				.action_baseValue
		]: updateDataFunctionNameTerminalTokenMapCode__update,
		[
			_TokenMapAction__skipGlyph_
				.action_baseValue
		]: updateDataFunctionNameTerminalTokenMapCode__noOperation,
		[
			_TokenMapAction__nextGlyph_
				.action_baseValue
		]: updateDataFunctionNameTerminalTokenMapCode__noOperation,
		[
			_TokenMapAction__newToken_
				.action_baseValue
		]: updateDataFunctionNameTerminalTokenMapCode__noOperation,
		[
			_TokenMapAction__startLayer_
				.action_baseValue
		]: updateDataFunctionNameTerminalTokenMapCode__noOperation,
		[
			_TokenMapAction__finishLayer_
				.action_baseValue
		]: updateDataFunctionNameTerminalTokenMapCode__update
	})

function updateDataFunctionNameTerminalTokenMapCode__noOperation() {}

function updateDataFunctionNameTerminalTokenMapCode__update(
	dataFunctionNameGraphAggragationResult,
	optionGraph,
	optionGraphIndex,
	optionTerminalAsciiCode
) {
	dataFunctionNameGraphAggragationResult
		.aggragation_terminalActionCodes[
			optionTerminalAsciiCode
		] = 
				optionGraph
					.child_getTerminalTokenMapActionCode({
						optionGraphIndex
					})
}

function spreadGraphAggragationOnTokenMap__noOperation() {}

function spreadGraphAggragationOnTokenMap__dataFunctionName({
	tokenMapResult,
	selfAggragation
}) {
	const bodyLoopTokenMapColumnOffset =
		tokenMapResult
			.length
	tokenMapResult
		.push(
			..._tokenMapColumnTemplate_
		)
	const terminalTokenMapColumnOffset =
		tokenMapResult
			.length
	tokenMapResult
		.push(
			..._tokenMapColumnTemplate_
		)
	// TODO may need to be more precise/thoughtful about applying postfix codes 
	_asciiCodes__whitespace_
		.forEach((
			somePostfixCode
		) => {
			// optimistically write skipGlyph code (could overwrite terminal graph terminal code (_asciiCodes__validSource_)) (may not be an issue, but probably is)
			selfAggragation
				.aggragation_terminalActionCodes[
					somePostfixCode
				] =
					_TokenMapAction__skipGlyph_
						.skipGlyph_getTokenMapActionCode({
							selfTokenMapColumnOffset:
								terminalTokenMapColumnOffset
						})
		})
	selfAggragation
		.aggragation_terminalActionCodes
		.forEach((
			someTerminalCode,
			terminalCodeIndex
		) => {
			tokenMapResult[
				terminalCodeIndex
				+ bodyLoopTokenMapColumnOffset
			] = someTerminalCode
			tokenMapResult[
				terminalCodeIndex
				+ terminalTokenMapColumnOffset
			] = someTerminalCode
		})
	selfAggragation
		.aggragation_bodyAsciiCodes
		.forEach((
			someBodyAsciiCode
		) => {
			tokenMapResult[
				someBodyAsciiCode
				+ bodyLoopTokenMapColumnOffset		
			] =
					_TokenMapAction__nextGlyph_
						.nextGlyph_getTokenMapActionCode({
							nextGlyphTokenMapColumnOffset:
								bodyLoopTokenMapColumnOffset
						})
		})
	const spreadState = {
    glyphAsciiCode: null,
    glyphActionCode: null,
    actionCodeBaseValue: null,
    tokenMapColumnOffset: 0,
    tokenMapGlyphIndex: null
	}
	selfAggragation
		.aggragation_initialAsciiCodes
		.forEach((
			someInitialAsciiCode
		) => {
			spreadState
				.glyphAsciiCode =
					someInitialAsciiCode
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
			_tokenMapActions__handleNextGlyph__dataFunctionName_bodyAsciiCode[
				spreadState
					.actionCodeBaseValue
			](
				tokenMapResult,
				selfAggragation,
				spreadState,
				bodyLoopTokenMapColumnOffset
			)
		})
}

const _tokenMapActions__handleNextGlyph__dataFunctionName_bodyAsciiCode =
	mapTokenMapActionHandlersToArray({
		[
			_TokenMapAction__tokenError_
				.action_baseValue
		]: handleNextGlyph__setNextGlyph,
		[
			_TokenMapAction__skipGlyph_
				.action_baseValue
		]: handleNextGlyph__setNextGlyph,
		[
			_TokenMapAction__nextGlyph_
				.action_baseValue
		]: handleNextGlyph__traceToken,
		[
			_TokenMapAction__newToken_
				.action_baseValue
		]: handleNextGlyph__setNextGlyph,
		[
			_TokenMapAction__startLayer_
				.action_baseValue
		]: handleNextGlyph__setNextGlyph,
		[
			_TokenMapAction__finishLayer_
				.action_baseValue
		]: handleNextGlyph__setNextGlyph
	})

function handleNextGlyph__traceToken(
	tokenMapResult,
	selfAggragation,
	spreadState,
	bodyLoopTokenMapColumnOffset
) {
	spreadState
		.tokenMapColumnOffset = 
			getActionCodeData(
				spreadState
					.glyphActionCode
			)
	// TODO encode/append staticTerminalColumn state in tokenMapColumns rather than proxy computing
	const staticTerminalColumn = 
		getStaticTerminalColumn({
			tokenMapResult,
			spreadState
		})
	if (staticTerminalColumn) {
		selfAggragation
			.aggragation_terminalActionCodes
			.forEach((
				someTerminalActionCode,
				terminalAsciiCode
			) => {
				spreadState
					.glyphAsciiCode =
						terminalAsciiCode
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
				if (
					_TokenMapAction__tokenError_
						.action_baseValue
				) {
					tokenMapResult[
						spreadState
							.tokenMapGlyphIndex
					] = someTerminalActionCode
				}
			})
	}
	selfAggragation
		.aggragation_bodyAsciiCodes
		.forEach((
			someBodyAsciiCode
		) => {
			spreadState
				.glyphAsciiCode =
					someBodyAsciiCode
			spreadState
				.tokenMapGlyphIndex =
					spreadState
						.glyphAsciiCodee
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
			_tokenMapActions__handleTraceBodyAsciiCode_[
				spreadState
					.actionCodeBaseValue
			](
      	selfAggragation,
        tokenMapResult,
        spreadState,
        bodyLoopTokenMapColumnOffset				
			)
		})
}

// proxy computation for checking/determing if tokenMapColumn is a terminal column of a static token
function getStaticTerminalColumn({
	tokenMapResult,
	spreadState
}) {
	spreadState
		.glyphAsciiCode =
			_asciiCodes__whitespace_[
				currentWhitespaceIndex
			]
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
	return spreadState
					.actionCodeBaseValue
				 === _TokenMapAction__skipGlyph_
					 		.action_baseValue
}

const _tokenMapActions__handleTraceBodyAsciiCode_ =
	mapTokenMapActionHandlersToArray({
		[
			_TokenMapAction__tokenError_
				.action_baseValue
		]: handleNextGlyph__setNextGlyph,
		[
			_TokenMapAction__skipGlyph_
				.action_baseValue
		]: handleTraceBodyAsciiCode__error,
		[
			_TokenMapAction__nextGlyph_
				.action_baseValue
		]: handleNextGlyph__traceToken,
		[
			_TokenMapAction__newToken_
				.action_baseValue
		]: handleTraceBodyAsciiCode__error,
		[
			_TokenMapAction__startLayer_
				.action_baseValue
		]: handleTraceBodyAsciiCode__error,
		[
			_TokenMapAction__finishLayer_
				.action_baseValue
		]: handleTraceBodyAsciiCode__error
	})

function handleTraceBodyAsciiCode__error() {
	throw "invalid path: handleTraceBodyAsciiCode__error"
}

function handleNextGlyph__setNextGlyph(
	tokenMapResult,
	selfAggragation,
	spreadState,
	bodyLoopTokenMapColumnOffset
) {
	tokenMapResult[
		spreadState
			.tokenMapGlyphIndex
	] =
			_TokenMapAction__nextGlyph_
				.nextGlyph_getTokenMapActionCode({
					nextGlyphTokenMapColumnOffset:
						bodyLoopTokenMapColumnOffset
				})
}

const _terminalLateralTokenMap_ = 
	getLateralTokenMap__terminal()

function getLateralTokenMap__terminal() {
  const tokenMapResult = [
    ..._tokenMapColumnTemplate_
  ]
  _asciiCodes__validSource_
    .forEach((
    	someValidSourceGlyphAsciiCode
    ) => {
      tokenMapResult[
      	someValidSourceGlyphAsciiCode
      ] =
        _TokenMapAction__finishLayer_
          .finishLayer_getTokenMapActionCode()
    })
  return new Uint32Array(
  	tokenMapResult
  )
}

export {
	_tokenMapColumnTemplate_,
	_terminalLateralTokenMap_,
	getLateralTokenMap__forward,
	handleLateralTokenMapOption__token_static,
	handleLateralTokenMapOption__token_literal,
	handleLateralTokenMapOption__token_dataFunctionName
}
