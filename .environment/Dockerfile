FROM alpine:3.21.3
ARG PROJECT_DIRECTORY_PATH
ENV PROJECT_DIRECTORY_PATH=$PROJECT_DIRECTORY_PATH
WORKDIR $PROJECT_DIRECTORY_PATH
RUN rm /etc/apk/repositories \
	&& echo https://dl-cdn.alpinelinux.org/alpine/v3.21/main > /etc/apk/repositories \
	&& echo https://dl-cdn.alpinelinux.org/alpine/v3.21/community >> /etc/apk/repositories \
	&& echo https://dl-cdn.alpinelinux.org/alpine/edge/testing >> /etc/apk/repositories
RUN apk update
RUN apk add git
RUN wget https://github.com/zyedidia/micro/releases/download/v2.0.14/micro-2.0.14-linux-arm64.tar.gz \
	&& tar -xzf ./micro-2.0.14-linux-arm64.tar.gz \
	&& rm -f ./micro-2.0.14-linux-arm64.targ.gz \
	&& mv ./micro-2.0.14/micro /usr/bin \
	&& rm -rf ./micro-2.0.14 
RUN apk add quickjs-static
RUN apk add quickjs-doc
