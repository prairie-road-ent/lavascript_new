import {
	_tokenMapColumnTemplate_,
	handleLateralTokenMapOption__token_normal
} from "../syntax-graph/getLateralTokenMap.js"
import {
	_TokenMapAction__nextGlyph_,
	_TokenMapAction__skipGlyph_
} from "../syntax-graph/TokenMapAction.js"
import {
	_AsciiMap__glyphCodes_,
	_asciiCodes__stringContent_,
	_asciiCodes__whitespace_
} from "../ascii.js"

function makeSyntax__token_literal_string_doubleQuote({
	syntax_key,
	token_updateSyntaxNodeResult
}) {
	return {
		__kind: "Syntax_Token_Literal_String_DoubleQuote",
		token_handleLateralTokenMapOption:
			handleLateralTokenMapOption__token_normal,
		token_pushInitialAsciiCodes:
			pushInitialAsciiCodes__literal_string,		
		token_spreadTokenOnMap:
			spreadTokenOnMap__literal_string,
		string_delimiterAsciiCode: 
			_AsciiMap__glyphCodes_
				.__doubleQuote__,
		syntax_key,
		token_updateSyntaxNodeResult
	}
}


function makeSyntax__token_literal_string_singleQuote({
	syntax_key,
	token_updateSyntaxNodeResult
}) {
	return {
		__kind: "Syntax_Token_Literal_String_SingleQuote",
		token_handleLateralTokenMapOption:
			handleLateralTokenMapOption__token_normal,
		token_pushInitialAsciiCodes:
			pushInitialAsciiCodes__literal_string,		
		token_spreadTokenOnMap:
			spreadTokenOnMap__literal_string,
		string_delimiterAsciiCode: 
			_AsciiMap__glyphCodes_
				.__singleQuote__,
		syntax_key,
		token_updateSyntaxNodeResult
	}
}

function pushInitialAsciiCodes__literal_string({
	terminalAsciiCodesResult,
	selfSyntax
}) {
	terminalAsciiCodesResult
		.push(
			selfSyntax
				.string_delimiterAsciiCode
		)
}

function spreadTokenOnMap__literal_string({
	selfSyntax,
	tokenMapResult,
	optionGraph,
	optionGraphIndex
}) {
	const stringContentColumnOffset=
		tokenMapResult
			.length
	tokenMapResult
		.push(
			..._tokenMapColumnTemplate_
		)
	const escapedStringContentColumnOffset =
		tokenMapResult
			.length
	tokenMapResult
		.push(
			..._tokenMapColumnTemplate_
		)
	const terminalColumnOffset =
		tokenMapResult
			.length
	tokenMapResult
		.push(
			..._tokenMapColumnTemplate_
		)
	tokenMapResult[
		selfSyntax
			.string_delimiterAsciiCode
	] =
			_TokenMapAction__nextGlyph_
				.nextGlyph_getTokenMapActionCode({
					nextGlyphTokenMapColumnOffset:
						stringContentColumnOffset
				})
	_asciiCodes__stringContent_
		.forEach((
			someStringContentAsciiCode
		) => {
			tokenMapResult[
				someStringContentAsciiCode
				+ stringContentColumnOffset
			] =
					_TokenMapAction__nextGlyph_
						.nextGlyph_getTokenMapActionCode({
							nextGlyphTokenMapColumnOffset:
								stringContentColumnOffset
						})
			tokenMapResult[
				someStringContentAsciiCode
				+ stringContentColumnOffset
			] =
					_TokenMapAction__nextGlyph_
						.nextGlyph_getTokenMapActionCode({
							nextGlyphTokenMapColumnOffset:
								stringContentColumnOffset
						})					
		})
	tokenMapResult[
		_AsciiMap__glyphCodes_
			.__backwardSlash__
		+ stringContentColumnOffset
	] =
			_TokenMapAction__nextGlyph_
				.nextGlyph_getTokenMapActionCode({
					nextGlyphTokenMapColumnOffset:
						escapedStringContentColumnOffset
				})
	tokenMapResult[
		selfSyntax
			.string_delimiterAsciiCode
		+ escapedStringContentColumnOffset
	] =
			_TokenMapAction__nextGlyph_
				.nextGlyph_getTokenMapActionCode({
					nextGlyphTokenMapColumnOffset:
						stringContentColumnOffset
				})
	tokenMapResult[
		selfSyntax
			.string_delimiterAsciiCode
		+ stringContentColumnOffset
	] =
			_TokenMapAction__nextGlyph_
				.nextGlyph_getTokenMapActionCode({
					nextGlyphTokenMapColumnOffset:
						terminalColumnOffset
				})
	_asciiCodes__whitespace_
		.forEach((
			somePostfixAsciiCode
		) => {
			tokenMapResult[
				somePostfixAsciiCode
				+ terminalColumnOffset
			] =
					_TokenMapAction__skipGlyph_
						.skipGlyph_getTokenMapActionCode({
							selfTokenMapColumnOffset:
								terminalColumnOffset
						})
		})
	const terminalAsciiCodes =
		optionGraph
			.child_getTerminalAsciiCodes({
				selfGraph:
					optionGraph
			})
	terminalAsciiCodes
		.forEach((
			someTerminalAsciiCode
		) => {
			tokenMapResult[
				someTerminalAsciiCode
				+ terminalColumnOffset
			] =
					optionGraph
						.child_getTerminalTokenMapActionCode({
							optionGraphIndex
						})
		})
}

export {
	makeSyntax__token_literal_string_doubleQuote,
	makeSyntax__token_literal_string_singleQuote
}
