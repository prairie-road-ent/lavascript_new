import { parseProgram__lavascript__quickjs } from "./parseProgram.js";

async function compileProgram__lavascript__quickjs({
  programStartModuleAbsolutePath,
}) {
  __compileProgram({
    parseProgram__: 
    	parseProgram__lavascript__quickjs,
    programStartModuleAbsolutePath,
  })
}

function __compileProgram({
  parseProgram__,
  programStartModuleAbsolutePath,
}) {
  const programModules = 
  	parseProgram__({
    	programStartModuleAbsolutePath,
  	})
}

export { 
	compileProgram__lavascript__quickjs 
}
