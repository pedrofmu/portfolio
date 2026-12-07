---
title: "Cross compile go with Docker"
seoTitle: "Cross compile Go with Docker"
description: "Cross compile Go for other operating systems and architectures with Docker buildx and QEMU, passing GOOS, GOARCH and GOARM as build args, and copy the binary."
date: "2025-04-16"
lang: "en"
slug: "go-cross-compile-docker"
type: "articulo"
tags: ["Go", "Docker", "DevOps"]
originalUrl: "https://medium.com/@pedrofm/cross-compile-go-with-docker-8f8d7b603c40"
cover: "/assets/blog/go-cross-compile-docker/1.webp"
coverAlt: "Illustration titled Cross compile Go with Docker, with the Go gopher next to the Docker whale"
translations: {}
---

This week I had to do some cross-compiling for different platforms and, to make things more difficult, different architectures.

To make my suffering useful to someone else — or at least help make theirs a little more bearable — I’m going to show you a simple way to perform cross-compiling using Docker.

The first step is to create our Docker image, which will act as a virtual machine for compiling. Therefore, it must have the same architecture as the platform we’re targeting.

This is what the Dockerfile would look like:

```dockerfile
# Choose our Go base image for compiling
FROM golang:1.23-bullseye AS builder

# Select architecture, OS, and ARM version if applicable
# ARG allows passing variables to the Dockerfile at build time
ARG BUILD_OS=linux
ARG BUILD_ARCH=amd64
ARG BUILD_ARM=7

# Set Go environment variables
ENV GOOS=$BUILD_OS
ENV GOARCH=$BUILD_ARCH
ENV GOARM=$BUILD_ARM

WORKDIR /app

# Copy the code into the container
COPY . .

# Compile :)
RUN go mod tidy && go build -o binary .
```

If you’re wondering why I use golang:1.23-bullseye and not a different one, it's for two reasons: first, I need 1.23 for my project, and second, with bullseye I can use apt to install the dependencies that CGO needs to compile. Adjust this to suit your own project.

But you might be asking: doesn’t Docker use the same architecture as the host machine?

That’s where Docker’s multiplatform option saves us. Basically, what it does is create a QEMU instance, and inside it, the Docker container is launched.

If you want a better explanation, you can visit:  
👉 [https://docs.docker.com/build/building/multi-platform/](https://docs.docker.com/build/building/multi-platform/)

There are other ways to do it, but the simplest is just to install the QEMU tools:

```bash
docker run --privileged --rm tonistiigi/binfmt --install all
```

Once QEMU is installed and you have the Dockerfile ready, it’s time to build the Docker image. Here’s an example:

```bash
docker buildx build \
  -f .github/workflows/Dockerfile \
  --platform linux/arm/v7 \
  --build-arg BUILD_OS=linux \
  --build-arg BUILD_ARCH=arm \
  --build-arg BUILD_ARM=6 \
  --load -t cross-compiler .
```

A couple of things to keep in mind: --platform values are the ones that show up after installing tonistiigi/binfmt. The most important part is selecting the architecture you want, and it must match the arguments.

I use --load because I run this in a GitHub Action, and if it's not loaded correctly, it can fail—this depends on your system’s image exporter.

As you can see in the Dockerfile, BUILD\_OS, BUILD\_ARCH, and BUILD\_ARM are alternative names for GOOS, GOARCH, and GOARM. I chose these names to make them easier to distinguish.

Here are some examples:

**Windows x86**  
\--platform linux/amd64  
BUILD\_OS=windows, BUILD\_ARCH=amd64, BUILD\_ARM=""

**Raspberry Pi (armv7)**  
\--platform linux/arm/v7  
BUILD\_OS=linux, BUILD\_ARCH=arm, BUILD\_ARM=7

**Linux arm64**  
\--platform linux/arm64  
BUILD\_OS=linux, BUILD\_ARCH=arm64, BUILD\_ARM=""

Once the image is ready, we can use it like any other image.

In my case, my pipeline to extract the compiled file is as follows:

```bash
docker_id=$(docker create --name temp-cross-compiler --platform linux/arm/v7 cross-compiler)
docker cp $docker_id:/app/binary .
docker rm $docker_id
```

Be careful here: the --platform used in docker create must be the same as the one specified when the image was created.

And with that, we now have a simple way to compile using Docker.

If you have any questions, feel free to send an email to:  
📧 contacto@pedrofm.dev
