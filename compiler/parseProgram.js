import { readModuleBytes__quickjs } from "./quickjs.js"

function parseProgram__lavascript__quickjs({
  programStartPath,
}) {
  return __parseProgram({
    parseProgramModule__: parseProgramModule__lavascript,
    readModuleBytes__: readModuleBytes__quickjs,
    programStartPath,
  });
}

function __parseProgram({
	readModuleBytes__,
  parseProgramModule__,
  programStartPath,
}) {
  var startModule = parseProgramModule__({
    programStartPath,
    moduleBytes: readModuleBytes__({
      modulePath: programStartPath,
    }),
  });
}

function parseProgramModule__lavascript({
  moduleBytes,
}) {
  return __parseProgramModule({
    // programSyntaxGraph__: null, // TODO
    moduleBytes,
  })
}

function __parseProgramModule({
  // programSyntaxGraph__,
  moduleBytes,
}) {
  var parseState = {
    moduleByteIndex: 0,
    moduleByteAsciiCode: null
  };
  while (
  	parseState.moduleByteIndex 
  	< moduleBytes.byteLength
  ) {
    parseState
    	.moduleByteAsciiCode = 
    		moduleBytes[
    			parseState.moduleByteIndex
    		]
    console.log(
      `[${parseState.moduleByteIndex}]: ${parseState.moduleByteAsciiCode} => ${
        String.fromCharCode(parseState.moduleByteAsciiCode)
      }`
    )
    parseState.moduleByteIndex = 
      parseState.moduleByteIndex 
      + 1
  }
}

export {
  parseProgram__lavascript__quickjs
}
