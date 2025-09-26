import { 
	readModuleBytes__quickjs 
} from "./quickjs/readModuleBytes.js"
import { 
	_moduleSyntaxGraph__lavascript_ 
} from "./syntax-graph/_moduleSyntaxGraph__lavascript_.js"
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
} from './syntax-graph/TokenMapAction.js'

function parseProgram__lavascript__quickjs({
  programStartModuleAbsolutePath,
}) {
  return __parseProgram({
    parseModule__: 
    	parseModule__lavascript,
    readModuleBytes__: 
    	readModuleBytes__quickjs,
    programStartModuleAbsolutePath
  })
}

function __parseProgram({
	readModuleBytes__,
  parseModule__,
  programStartModuleAbsolutePath,
}) {
  const startModule = 
  	parseModule__({
    	moduleBytes: 
    		readModuleBytes__({
      		moduleAbsolutePath: 
      			programStartModuleAbsolutePath
      	})
    })
}

function parseModule__lavascript({
  moduleBytes
}) {
  return __parseModule({
   	moduleSyntaxGraph__: 
   		_moduleSyntaxGraph__lavascript_,
    moduleBytes
  })
}

function __parseModule({
  moduleSyntaxGraph__,
  moduleBytes
}) {
	// TODO TODO TODO
	console.log(
		JSON.stringify(
			moduleSyntaxGraph__
				.graph_lateralTokenMap,
				null,
				0
		)
	)
  const parseState = {
    moduleByteIndex: 0,
    moduleByteAsciiCode: null,
    //
    currentGraph: moduleSyntaxGraph__,
    currentBaseGraph: moduleSyntaxGraph__,
    baseGraphStack: [],
    //
    tokenMapColumnOffset: 0,
    tokenMapActionCode: null,
    actionCodeBaseValue: null,
    tokenAsciiCodes: []
    //
  }
  while (
  	parseState.moduleByteIndex 
  	< moduleBytes.byteLength
  ) {
    parseState
    	.moduleByteAsciiCode = 
    		moduleBytes[
    			parseState
    				.moduleByteIndex
    		]
    console.log(
      `[${parseState.moduleByteIndex}]: ${parseState.moduleByteAsciiCode} => ${
        String.fromCharCode(parseState.moduleByteAsciiCode)
      }`
    )
    updateParseState(
    	parseState
    )
    parseState
    	.moduleByteIndex = 
      	parseState
      		.moduleByteIndex 
      	+ 1
  }
}

function updateParseState(
	parseState
) {
	parseState
		.tokenMapActionCode =
			parseState
				.currentGraph
				.graph_lateralTokenMap[
					parseState
						.moduleByteAsciiCode
					+ parseState
							.tokenMapColumnOffset
				]	
	parseState
		.actionCodeBaseValue =
			getActionCodeBaseValue(
				parseState
					.tokenMapActionCode
			)
	_tokenMapActions__handleParseMatch_[
		parseState
			.actionCodeBaseValue
	](
		parseState
	)
}

function resetTokenParseState(
  parseState
) {
  parseState
    .tokenMapColumnOffset = 0
  parseState
    .tokenAsciiCodes
    .length = 0
}

const _tokenMapActions__handleParseMatch_ =
	mapTokenMapActionHandlersToArray({
		[
			_TokenMapAction__tokenError_
				.action_baseValue
		]: handleParseMatch__tokenError,
		[
			_TokenMapAction__skipGlyph_
				.action_baseValue
		]: handleParseMatch__skipGlyph,
		[
			_TokenMapAction__nextGlyph_
				.action_baseValue
		]: handleParseMatch__nextGlyph,
		[
			_TokenMapAction__newToken_
				.action_baseValue
		]: handleParseMatch__newToken,
		[
			_TokenMapAction__startLayer_
				.action_baseValue
		]: handleParseMatch__startLayer,
		[
			_TokenMapAction__finishLayer_
				.action_baseValue
		]: handleParseMatch__finishLayer
	})
	
function handleParseMatch__tokenError() {
  throw "token error"
}

function handleParseMatch__skipGlyph(
  parseState
) {
  parseState
  	.tokenMapColumnOffset = 
    	getActionCodeData(
      	parseState
      		.tokenMapActionCode
    	)
}

function handleParseMatch__nextGlyph(
  parseState
) {
  parseState
    .tokenMapColumnOffset = 
    	getActionCodeData(
      	parseState
      		.tokenMapActionCode
    	)
  parseState
  	.tokenAsciiCodes
    .push(
    	parseState
    		.moduleByteAsciiCode
    )
}

function handleParseMatch__newToken(
  parseState
) {
  parseState
  	.currentGraph = 
  		parseState
      	.currentGraph
      	.graph_lateralOptions[
        	getActionCodeData(
          	parseState
          		.tokenMapActionCode
        	)
      	]
  // parseState
  //   .currentBaseGraph
  //   .graph_syntax
  //   .base_handleNewToken(
  //   	parseState
  //   )
  resetTokenParseState(
  	parseState
  )
  updateParseState(
  	parseState
  )
}

function handleParseMatch__startLayer(
  parseState
) {
  parseState
 		.baseGraphStack
    .push(
    	parseState
    		.currentBaseGraph
    )
  parseState
    .currentBaseGraph = 
    	parseState
      	.currentGraph
      	.graph_lateralGraphOptions[
        	getActionCodeData(
          	parseState
            	.tokenMapActionCode
        	)
      	]
  // parseState
  //   .syntaxNodeResultStack
  //   .push(
  //     parseState
  //       .currentSyntaxNodeResult
  //   )
  // parseState
  //   .currentSyntaxNodeResult = 
  //   	parseState
  //     	.currentBaseGraph
  //     	.graph_syntax
  //     	.base_initializeSyntaxNodeResult(
  //       	parseState
  //     	)
  parseState
    .currentGraph = 
    	parseState
      	.currentBaseGraph
      	.layer_entryTokenGraph
  resetTokenParseState(
  	parseState
  )
  updateParseState(
  	parseState
  )
}

function handleParseMatch__finishLayer(
  parseState
) {
  parseState
    .currentGraph = 
    	parseState
      	.currentBaseGraph
      	.layer_return
  parseState
    .currentBaseGraph = 
    	parseState
      	.baseGraphStack
      	.pop()
  // const baseSyntaxNodeResult = 
  // 	parseState
  //   	.syntaxNodeResultStack
  //   	.pop()
  // parseState
  //   .currentBaseGraph
  //   .graph_syntax
  //   .base_handleNewSyntaxNode(
  //     baseSyntaxNodeResult,
  //     parseState
  //       .currentSyntaxNodeResult
  //   )
  // parseState
  //   .currentSyntaxNodeResult = 
  //   	baseSyntaxNodeResult
  resetTokenParseState(
  	parseState
  )
  updateParseState(
  	parseState
  )
}

export {
  parseProgram__lavascript__quickjs
}
