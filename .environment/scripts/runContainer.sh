#! /bin/sh

source ./.environment/shell/variables.sh
docker build  \
  --file ./.environment/Dockerfile \
  --tag $PROJECT_NAME \
  --build-arg PROJECT_DIRECTORY_PATH=$PROJECT_DIRECTORY_PATH \
  ./
docker run \
  --interactive \
  --tty \
  --read-only \
  --cap-drop ALL \
  --volume ./:$PROJECT_DIRECTORY_PATH \
  --mount type=tmpfs,destination=/tmp \
  --entrypoint ./.environment/scripts/setupContainer.sh \
  $PROJECT_NAME
