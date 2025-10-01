import { handleLateralTokenMapOption__token_dataFunctionName } from "../syntax-graph/getLateralTokenMap.js"
import {
	_asciiCodes__initialAsciiCodes_dataFunctionName_,
	_asciiCodes__bodyAsciiCodes_dataFunctionName_
} from "../ascii.js"

function makeSyntax__token_dataFunctionName({
	syntax_key,
	token_updateSyntaxNodeResult
}) {
	return {
		__kind: "Syntax_Token_DataFunctionName",
		token_handleLateralTokenMapOption:
			handleLateralTokenMapOption__token_dataFunctionName,
		token_pushInitialAsciiCodes:
			pushInitialAsciiCodes__dataFunctionName,
		token_spreadOnTokenMap:
			spreadOnTokenMap__noOperation,
		syntax_key,
		token_updateSyntaxNodeResult
	}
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

function spreadOnTokenMap__noOperation() {}

export {
	makeSyntax__token_dataFunctionName
}
