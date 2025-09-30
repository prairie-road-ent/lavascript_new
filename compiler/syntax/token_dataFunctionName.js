import {
	_AsciiMap__glyphCodes_,
	_asciiCodes__lowercaseLetters_,
	_asciiCodes__uppercaseLetters_
} from '../ascii.js'
import {
	handleLateralTokenMapOption__token_dataFunctionName
} from '../syntax-graph/getLateralTokenMap.js'

const _asciiCodes__initialAsciiCodes_dataFunctionName_ = [
  _AsciiMap__glyphCodes_
  	.__underscore__,
  ..._asciiCodes__lowercaseLetters_
]

const _asciiCodes__bodyAsciiCodes_dataFunctionName_ = [
  _AsciiMap__glyphCodes_
  	.__underscore__,
  ..._asciiCodes__lowercaseLetters_,
  ..._asciiCodes__uppercaseLetters_
]

function makeSyntax__token_dataFunctionName({
	syntax_key,
	token_updateSyntaxNodeResult
}) {
	return {
		__kind: 'Syntax_Token_DataFunctionName',
		token_handleLateralTokenMapOption:
			handleLateralTokenMapOption__token_dataFunctionName,
		token_pushInitialAsciiCodes:
			pushInitialAsciiCodes__dataFunctionName,
		syntax_key,
		token_updateSyntaxNodeResult
	}
}

function handleLateralTokenMapOption__dataFunctionNamee({
	lateralOptionGroupsResult,
	parentGraph,
	parentGraphIndex
}) {
	// TODO
}

function pushInitialAsciiCodes__dataFunctionName({
	terminalAsciiCodesResult,
	selfSyntax
}) {
	terminalAsciiCodesResult
		.push(
			..._asciiCodes__initialAsciiCodes_dataFunctionName_
		)
}

export {
	makeSyntax__token_dataFunctionName,
	_asciiCodes__initialAsciiCodes_dataFunctionName_,
	_asciiCodes__bodyAsciiCodes_dataFunctionName_
}
