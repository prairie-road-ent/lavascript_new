import { parseProgram__lavascript__quickjs } from "./parseProgram.js";

async function compileProgram__lavascript__quickjs({
  programStartPath,
}) {
  __compileProgram({
    parseProgram__: parseProgram__lavascript__quickjs,
    programStartPath,
  })
}

function __compileProgram({
  parseProgram__,
  programStartPath,
}) {
  var programModules = parseProgram__({
    programStartPath,
  })
}

export { 
	compileProgram__lavascript__quickjs 
}
