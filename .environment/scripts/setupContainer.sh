#! /bin/sh

source $PROJECT_DIRECTORY_PATH/.environment/shell/variables.sh
if [ ! -d "$PROJECT_MICRO_DIRECTORY_PATH" ]; then
	mkdir $PROJECT_MICRO_DIRECTORY_PATH
fi
export ENV="$PROJECT_SHELL_DIRECTORY_PATH/index.sh"
exec /bin/sh
