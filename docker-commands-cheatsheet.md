# 🐳 Docker Commands – Complete Cheat Sheet

> A complete, organized reference of Docker CLI commands — from basics to advanced (Compose, Swarm, Buildx). Built for quick lookup and easy GitHub sharing.

📝 **Note:** Anything inside `<angle brackets>` is a placeholder — replace it with your actual image name, container name/ID, path, etc.

---

## 📑 Table of Contents

1. [Installation & Version Info](#1-installation--version-info)
2. [Image Commands](#2-image-commands)
3. [Container Lifecycle Commands](#3-container-lifecycle-commands)
4. [Common `docker run` Flags](#4-common-docker-run-flags)
5. [Container Inspection & Monitoring](#5-container-inspection--monitoring)
6. [Container Interaction Commands](#6-container-interaction-commands)
7. [Network Commands](#7-network-commands)
8. [Volume Commands](#8-volume-commands)
9. [Docker Compose Commands](#9-docker-compose-commands)
10. [System & Cleanup Commands](#10-system--cleanup-commands)
11. [Registry & Login Commands](#11-registry--login-commands)
12. [Buildx / Multi-Platform Build](#12-buildx--multi-platform-build)
13. [Docker Swarm Commands](#13-docker-swarm-commands)
14. [Docker Context Commands](#14-docker-context-commands)
15. [Dockerfile Instructions (Bonus Reference)](#15-dockerfile-instructions-bonus-reference)
16. [Advanced / Rarely Used Commands](#16-advanced--rarely-used-commands)
17. [Useful One-Liners](#17-useful-one-liners)

---

## 1. Installation & Version Info

```bash
docker --version              # Show installed Docker version
docker version                # Detailed client + server (daemon) version info
docker info                   # System-wide info (containers, images, storage driver, etc.)
docker help                   # List all available commands
docker <command> --help       # Help for a specific command
```

---

## 2. Image Commands

```bash
docker images                          # List all local images
docker image ls                        # Same as above (newer syntax)
docker pull <image>                    # Download image from Docker Hub
docker pull <image>:<tag>              # Pull a specific version/tag
docker build -t <name>:<tag> .         # Build an image from Dockerfile in current dir
docker build -t <name>:<tag> -f <path/to/Dockerfile> .   # Build using a custom Dockerfile
docker build --no-cache -t <name> .    # Build without using cache
docker tag <image> <new-name>:<tag>    # Create a new tag for an image
docker push <name>:<tag>               # Push image to a registry (Docker Hub, etc.)
docker rmi <image>                     # Remove one or more images
docker image rm <image>                # Same as above
docker image inspect <image>           # Full metadata about an image (JSON)
docker history <image>                 # Show build layer history of an image
docker save -o <file>.tar <image>      # Save image as a tar archive
docker load -i <file>.tar              # Load image from a tar archive
docker image prune                     # Remove dangling (unused) images
docker image prune -a                  # Remove ALL unused images (not just dangling)
docker commit <container> <new-image>:<tag>   # Create a new image from a container's changes
```

---

## 3. Container Lifecycle Commands

```bash
docker run <image>                          # Create + start a container
docker run -d <image>                       # Run in detached mode (background)
docker run -it <image> bash                 # Run interactively with a terminal shell
docker run --name <name> <image>            # Give the container a custom name
docker create <image>                       # Create a container without starting it
docker start <container>                    # Start an existing stopped container
docker stop <container>                     # Gracefully stop a running container
docker restart <container>                  # Restart a container
docker pause <container>                    # Pause all processes in a container
docker unpause <container>                  # Resume a paused container
docker kill <container>                     # Force-stop a container immediately
docker rm <container>                       # Remove a stopped container
docker rm -f <container>                    # Force remove a running container
docker rename <old-name> <new-name>         # Rename a container
docker wait <container>                     # Block until container stops; prints exit code
```

---

## 4. Common `docker run` Flags

| Flag | Purpose |
|------|---------|
| `-d` | Detached mode — run in background |
| `-it` | Interactive terminal (combines `-i` + `-t`) |
| `--name <name>` | Assign a custom container name |
| `-p <host>:<container>` | Map a host port to a container port |
| `-v <host-path>:<container-path>` | Mount a volume/bind-mount |
| `-e <KEY>=<value>` | Set an environment variable |
| `--env-file <file>` | Load environment variables from a file |
| `--rm` | Auto-remove container when it exits |
| `--network <name>` | Connect to a specific network |
| `--restart <policy>` | Restart policy: `no`, `on-failure`, `always`, `unless-stopped` |
| `-w <path>` | Set working directory inside the container |
| `-u <user>` | Run as a specific user |
| `--memory <limit>` | Limit memory usage (e.g. `512m`) |
| `--cpus <n>` | Limit CPU usage (e.g. `1.5`) |
| `--link <container>` | Legacy link to another container |

---

## 5. Container Inspection & Monitoring

```bash
docker ps                            # List running containers
docker ps -a                         # List all containers (including stopped)
docker ps -q                         # List only container IDs
docker inspect <container>           # Full container metadata (JSON)
docker logs <container>              # View container logs
docker logs -f <container>           # Follow logs in real-time
docker logs --tail 100 <container>   # Show last 100 lines of logs
docker top <container>               # Show running processes inside a container
docker stats                         # Live CPU/memory/network stats (all containers)
docker stats <container>             # Live stats for one container
docker port <container>              # Show container's port mappings
docker diff <container>              # Show changed files/dirs in a container
docker events                        # Stream real-time events from the Docker daemon
```

---

## 6. Container Interaction Commands

```bash
docker exec -it <container> bash          # Open an interactive shell in a running container
docker exec <container> <command>         # Run a one-off command inside a container
docker attach <container>                 # Attach your terminal to the container's main process
docker cp <container>:<path> <host-path>  # Copy file/folder from container to host
docker cp <host-path> <container>:<path>  # Copy file/folder from host to container
docker export <container> > file.tar      # Export container filesystem as a tar archive
docker import file.tar <image-name>       # Import a tarball as a new image
```

---

## 7. Network Commands

```bash
docker network ls                                # List all networks
docker network create <name>                     # Create a new network
docker network create -d bridge <name>           # Create a bridge network explicitly
docker network rm <name>                         # Remove a network
docker network inspect <name>                    # Detailed network info (JSON)
docker network connect <network> <container>     # Connect a running container to a network
docker network disconnect <network> <container>  # Disconnect a container from a network
docker network prune                             # Remove all unused networks
```

---

## 8. Volume Commands

```bash
docker volume ls                     # List all volumes
docker volume create <name>          # Create a new volume
docker volume rm <name>              # Remove a volume
docker volume inspect <name>         # Detailed volume info (JSON)
docker volume prune                  # Remove all unused volumes
```

---

## 9. Docker Compose Commands

```bash
docker compose up                    # Create and start all services (docker-compose.yml)
docker compose up -d                 # Start in detached mode
docker compose up --build            # Rebuild images before starting
docker compose down                  # Stop and remove containers, networks
docker compose down -v               # Also remove named volumes
docker compose build                 # Build/rebuild services
docker compose ps                    # List containers for this compose project
docker compose logs                  # View logs from all services
docker compose logs -f <service>     # Follow logs for a specific service
docker compose exec <service> <cmd>  # Run a command inside a running service
docker compose stop                  # Stop services without removing them
docker compose start                 # Start existing stopped services
docker compose restart               # Restart all services
docker compose config                # Validate and view the resolved compose file
docker compose pull                  # Pull the latest images for services
docker compose rm                    # Remove stopped service containers
```
> 💡 Older setups use the hyphenated `docker-compose` (v1, standalone Python tool). Newer Docker installs use `docker compose` (v2, no hyphen, built into the CLI as a plugin).

---

## 10. System & Cleanup Commands

```bash
docker system df                 # Show disk space used by images/containers/volumes
docker system prune              # Remove unused containers, networks, dangling images
docker system prune -a           # Also remove all unused images (not just dangling)
docker system prune -a --volumes # Also remove unused volumes — use with caution!
docker system info               # System-wide information
docker system events             # Real-time events from the daemon
```

---

## 11. Registry & Login Commands

```bash
docker login                     # Log in to Docker Hub
docker login <registry-url>      # Log in to a private/custom registry
docker logout                    # Log out of current registry
docker search <term>             # Search Docker Hub for images
```

---

## 12. Buildx / Multi-Platform Build

```bash
docker buildx create --use                          # Create and switch to a new builder
docker buildx build -t <name> .                     # Build using buildx
docker buildx build --platform linux/amd64,linux/arm64 -t <name> . --push  # Multi-arch build & push
docker buildx ls                                    # List available builders
docker buildx inspect                               # Inspect the current builder
```

---

## 13. Docker Swarm Commands

```bash
docker swarm init                               # Initialize a new swarm (this node becomes manager)
docker swarm join --token <token> <ip>:<port>   # Join a swarm as worker/manager
docker swarm leave                              # Leave the swarm
docker swarm leave --force                      # Force leave (for managers)
docker node ls                                  # List nodes in the swarm
docker service create --name <name> <image>     # Create a new service
docker service ls                               # List running services
docker service scale <service>=<replicas>       # Scale a service up/down
docker service update <service>                 # Update a running service
docker service rm <service>                     # Remove a service
docker stack deploy -c <compose-file> <stack-name>  # Deploy a stack from a compose file
docker stack ls                                 # List stacks
docker stack services <stack-name>              # List services in a stack
docker stack rm <stack-name>                    # Remove a stack
```

---

## 14. Docker Context Commands

```bash
docker context ls                # List all contexts
docker context create <name>     # Create a new context (e.g. for remote Docker host)
docker context use <name>        # Switch active context
docker context rm <name>         # Remove a context
```

---

## 15. Dockerfile Instructions (Bonus Reference)

Not CLI commands, but essential when writing a `Dockerfile`:

```dockerfile
FROM <image>                    # Base image to build from
WORKDIR <path>                  # Set the working directory
COPY <src> <dest>               # Copy files from host into image
ADD <src> <dest>                # Like COPY, but also supports URLs & auto-extracts tar files
RUN <command>                   # Run a command at build time (creates a new layer)
CMD ["executable", "arg"]       # Default command when container starts (can be overridden)
ENTRYPOINT ["executable"]       # Configures container to run as an executable
EXPOSE <port>                   # Documents which port(s) the container listens on
ENV <key>=<value>               # Set an environment variable
ARG <name>=<default>            # Define a build-time-only variable
VOLUME <path>                   # Create a mount point for external storage
USER <user>                     # Set the user for subsequent instructions
LABEL <key>=<value>              # Add metadata to the image
HEALTHCHECK CMD <command>       # Define how to test container health
ONBUILD <instruction>            # Trigger instruction when this image is used as a base
STOPSIGNAL <signal>              # Set the system call signal to stop the container
SHELL ["executable", "params"]  # Override the default shell used for RUN/CMD
```

---

## 16. Advanced / Rarely Used Commands

```bash
docker manifest inspect <image>                     # Inspect multi-arch manifest of an image
docker plugin ls                                    # List installed plugins
docker plugin install <plugin>                      # Install a plugin
docker trust sign <image>                           # Sign an image (Docker Content Trust)
docker checkpoint create <container> <checkpoint>   # Create a checkpoint (experimental, Linux only)
```

---

## 17. Useful One-Liners

```bash
docker stop $(docker ps -aq)                        # Stop all running containers
docker rm $(docker ps -aq)                          # Remove all containers
docker rmi $(docker images -q)                       # Remove all images
docker rmi $(docker images -f "dangling=true" -q)    # Remove only dangling images
docker system prune -a --volumes -f                  # Nuclear cleanup — removes everything unused
docker exec -it $(docker ps -q -l) bash              # Shell into the most recently created container
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"  # Clean, custom-formatted ps output
docker logs $(docker ps -q -l) -f                    # Follow logs of the most recently started container
```

---

⭐ Save this, push it to your GitHub repo, and use it as your go-to Docker reference!
