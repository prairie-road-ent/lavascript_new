import { 
	readModuleBytes__quickjs 
} from "./quickjs/readModuleBytes.js"
import { 
	_moduleSyntaxGraph__lavascript_ 
} from "./syntax-graph/_moduleSyntaxGraph__lavascript_.js"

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
  moduleBytes,
}) {
  return __parseModule({
   	moduleSyntaxGraph__: 
   		_moduleSyntaxGraph__lavascript_,
    moduleBytes
  })
}

function __parseModule({
  moduleSyntaxGraph__,
  moduleBytes,
}) {
	// TODO TODO TODO
	console.log(
		JSON.stringify(
			moduleSyntaxGraph__
				.graph_lateralGraphOptions[0]
				.layer_entryTokenGraph
				.graph_lateralGraphOptions[0]
				.layer_entryTokenGraph
				.graph_lateralGraphOptions[0]
				.graph_lateralTokenMap,
				null,
				2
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
    tokenAsciiCodes: [],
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
	// TODO
	// _tokenMapActions__handleParseMatch_[
	// 	parseState
	// 		.actionCodeBaseValue
	// ](
	// 	parseState
	// )
}

export {
  parseProgram__lavascript__quickjs
}
