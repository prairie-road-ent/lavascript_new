import { readModuleBytes__quickjs } from "./quickjs/readModuleBytes.js"

function parseProgram__lavascript__quickjs({
  programStartModuleAbsolutePath,
}) {
  return __parseProgram({
    parseProgramModule__: 
    	parseProgramModule__lavascript,
    readModuleBytes__: 
    	readModuleBytes__quickjs,
    programStartModuleAbsolutePath
  })
}

function __parseProgram({
	readModuleBytes__,
  parseProgramModule__,
  programStartModuleAbsolutePath,
}) {
  const startModule = 
  	parseProgramModule__({
    	moduleBytes: 
    		readModuleBytes__({
      		moduleAbsolutePath: 
      			programStartModuleAbsolutePath
      	})
    })
}

function parseProgramModule__lavascript({
  moduleBytes,
}) {
  return __parseProgramModule({
    // programSyntaxGraph__: null, // TODO
    moduleBytes
  })
}

function __parseProgramModule({
  // programSyntaxGraph__,
  moduleBytes,
}) {
  const parseState = {
    moduleByteIndex: 0,
    moduleByteAsciiCode: null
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
    parseState
    	.moduleByteIndex = 
      	parseState
      		.moduleByteIndex 
      	+ 1
  }
}

export {
  parseProgram__lavascript__quickjs
}
