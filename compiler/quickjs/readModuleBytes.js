import { FileSystem } from './FileSystem.js'

function readModuleBytes__quickjs({
	moduleAbsolutePath
}) {
	return FileSystem
		.readFileBytes__sync({
			fileAbsolutePath:
				moduleAbsolutePath
		})
}

export {
	readModuleBytes__quickjs
}
