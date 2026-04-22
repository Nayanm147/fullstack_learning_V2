const QUESTIONS_DB = {
  "devops": [
    {
      "question": "What is the difference between 'git fetch' and 'git pull'?",
      "options": [
        "They are identical commands with different names",
        "git fetch downloads remote changes without merging; git pull downloads AND merges remote changes into the current branch",
        "git pull downloads changes without merging; git fetch downloads and merges automatically",
        "git fetch only works with tags; git pull works with branches"
      ],
      "correct": "git fetch downloads remote changes without merging; git pull downloads AND merges remote changes into the current branch"
    },
    {
      "question": "What does the following Git command do?\ngit reset --hard HEAD~2",
      "options": [
        "Moves HEAD back 2 commits, keeping staged and working directory changes intact",
        "Moves HEAD back 2 commits and discards all changes in staging area and working directory",
        "Creates a new commit that undoes the last 2 commits",
        "Deletes the last 2 commits from the remote repository"
      ],
      "correct": "Moves HEAD back 2 commits and discards all changes in staging area and working directory"
    },
    {
      "question": "What is the difference between 'git reset' and 'git revert'?",
      "options": [
        "git revert modifies history; git reset creates a new commit",
        "git reset modifies commit history (moves HEAD); git revert creates a new commit that undoes a previous commit, preserving history — safer for shared branches",
        "git reset is for staged files only; git revert is for committed files",
        "They are identical in behavior"
      ],
      "correct": "git reset modifies commit history (moves HEAD); git revert creates a new commit that undoes a previous commit, preserving history — safer for shared branches"
    },
    {
      "question": "What does 'git stash pop' do compared to 'git stash apply'?",
      "options": [
        "git stash pop applies the most recent stash and removes it from the stash list; git stash apply applies it but keeps it in the stash list",
        "git stash apply removes the stash; git stash pop keeps it",
        "They are identical",
        "git stash pop only works on the latest stash; git stash apply works on any stash by index"
      ],
      "correct": "git stash pop applies the most recent stash and removes it from the stash list; git stash apply applies it but keeps it in the stash list"
    },
    {
      "question": "What does the following command do?\ngit log --oneline --graph --all",
      "options": [
        "Shows the commit history of the current branch only in full detail",
        "Displays a condensed, ASCII graph of all branches and their commit history in one line per commit",
        "Merges all branches into a linear graph",
        "Lists all tags and branches with their last commit"
      ],
      "correct": "Displays a condensed, ASCII graph of all branches and their commit history in one line per commit"
    },
    {
      "question": "What is the purpose of 'git cherry-pick <commit-hash>'?",
      "options": [
        "It merges an entire branch into the current branch",
        "It applies the changes introduced by a specific commit onto the current branch without merging the full branch",
        "It selects the best commit from a merge conflict",
        "It picks a commit and moves it to a different repository"
      ],
      "correct": "It applies the changes introduced by a specific commit onto the current branch without merging the full branch"
    },
    {
      "question": "What is a 'detached HEAD' state in Git?",
      "options": [
        "HEAD points to a deleted branch",
        "HEAD points directly to a specific commit rather than a branch; commits made here are not on any branch and may be lost",
        "HEAD is corrupted and cannot be used",
        "HEAD points to a remote tracking branch"
      ],
      "correct": "HEAD points directly to a specific commit rather than a branch; commits made here are not on any branch and may be lost"
    },
    {
      "question": "What is the difference between a merge commit and a rebase in Git?",
      "options": [
        "Merge creates a new merge commit preserving branch history; rebase replays commits from one branch onto another, creating a linear history",
        "Rebase creates a merge commit; merge creates a linear history",
        "They produce identical results in all scenarios",
        "Rebase is only used for resolving conflicts; merge is for integrating features"
      ],
      "correct": "Merge creates a new merge commit preserving branch history; rebase replays commits from one branch onto another, creating a linear history"
    },
    {
      "question": "In GitHub, what is a Pull Request (PR)?",
      "options": [
        "A command to pull code from a remote repository",
        "A request to merge changes from one branch (or fork) into another, enabling code review and discussion before merging",
        "A way to pull Docker images from GitHub Container Registry",
        "A request sent to collaborators to pull the latest code"
      ],
      "correct": "A request to merge changes from one branch (or fork) into another, enabling code review and discussion before merging"
    },
    {
      "question": "What is the purpose of a '.gitignore' file?",
      "options": [
        "It lists files that Git should delete from the repository",
        "It specifies intentionally untracked files and patterns that Git should ignore and not include in version control",
        "It configures global Git settings for the repository",
        "It prevents specific branches from being pushed to remote"
      ],
      "correct": "It specifies intentionally untracked files and patterns that Git should ignore and not include in version control"
    },
    {
      "question": "What happens when you run 'git commit --amend'?",
      "options": [
        "Creates a new separate commit on top of the last one",
        "Modifies the most recent commit by replacing it with a new commit that includes staged changes and/or an updated commit message",
        "Reverts the last commit and stages all changes",
        "Amends the remote repository's last commit directly"
      ],
      "correct": "Modifies the most recent commit by replacing it with a new commit that includes staged changes and/or an updated commit message"
    },
    {
      "question": "What is the difference between 'git merge --ff' and 'git merge --no-ff'?",
      "options": [
        "--ff creates a merge commit; --no-ff performs a fast-forward and skips the merge commit",
        "--ff (fast-forward) moves the branch pointer without a merge commit when possible; --no-ff always creates a merge commit, preserving branch history",
        "--no-ff is faster because it skips history checks",
        "They are identical in all scenarios"
      ],
      "correct": "--ff (fast-forward) moves the branch pointer without a merge commit when possible; --no-ff always creates a merge commit, preserving branch history"
    },
    {
      "question": "What is the difference between 'forking' a repository and 'cloning' it on GitHub?",
      "options": [
        "Forking creates a server-side copy under your GitHub account; cloning creates a local copy on your machine",
        "Cloning creates a server-side copy; forking creates a local copy",
        "They are identical; forking is just GitHub's name for cloning",
        "Forking only works for private repositories; cloning works for public ones"
      ],
      "correct": "Forking creates a server-side copy under your GitHub account; cloning creates a local copy on your machine"
    },
    {
      "question": "What does 'git rebase -i HEAD~3' allow you to do?",
      "options": [
        "Rebase the current branch onto a remote branch interactively",
        "Interactively rewrite the last 3 commits — squashing, editing messages, reordering, or dropping commits",
        "Create 3 new branches from the last 3 commits",
        "Merge the last 3 commits into a new branch"
      ],
      "correct": "Interactively rewrite the last 3 commits — squashing, editing messages, reordering, or dropping commits"
    },
    {
      "question": "What is the purpose of 'git tag -a v1.0 -m \"Release 1.0\"'?",
      "options": [
        "Creates a lightweight tag (no metadata) on the current commit",
        "Creates an annotated tag with a message, stored as a full Git object with tagger info and date",
        "Tags a specific branch for deployment",
        "Creates a release branch named v1.0"
      ],
      "correct": "Creates an annotated tag with a message, stored as a full Git object with tagger info and date"
    },
    {
      "question": "What is the purpose of a Dockerfile?",
      "options": [
        "A configuration file that manages running Docker containers",
        "A text file containing instructions to build a Docker image layer by layer",
        "A file that defines Docker network and volume configurations",
        "A YAML file for orchestrating multiple Docker containers"
      ],
      "correct": "A text file containing instructions to build a Docker image layer by layer"
    },
    {
      "question": "What is the difference between the CMD and ENTRYPOINT instructions in a Dockerfile?",
      "options": [
        "CMD sets the image name; ENTRYPOINT sets the container name",
        "ENTRYPOINT defines the main executable that always runs; CMD provides default arguments that can be overridden at runtime",
        "CMD defines the main executable; ENTRYPOINT provides overridable defaults",
        "They are identical; ENTRYPOINT is the newer syntax for CMD"
      ],
      "correct": "ENTRYPOINT defines the main executable that always runs; CMD provides default arguments that can be overridden at runtime"
    },
    {
      "question": "What does the following Dockerfile instruction do?\nCOPY . /app\nWORKDIR /app\nRUN npm install",
      "options": [
        "Copies files, sets working directory to /app, and runs npm install inside the container during image build",
        "Copies the /app directory to the host during container startup",
        "Sets environment variables and installs npm globally",
        "Mounts the current directory as a volume at /app"
      ],
      "correct": "Copies files, sets working directory to /app, and runs npm install inside the container during image build"
    },
    {
      "question": "What is the difference between 'docker run' and 'docker exec'?",
      "options": [
        "docker run executes a command in a running container; docker exec creates a new container",
        "docker run creates and starts a new container from an image; docker exec runs a command inside an already-running container",
        "docker exec creates a new container; docker run restarts an existing one",
        "They are identical commands"
      ],
      "correct": "docker run creates and starts a new container from an image; docker exec runs a command inside an already-running container"
    },
    {
      "question": "What does 'docker run -d -p 8080:80 nginx' do?",
      "options": [
        "Runs nginx in the foreground and maps host port 80 to container port 8080",
        "Runs nginx in detached (background) mode and maps host port 8080 to container port 80",
        "Pulls and builds an nginx image from Docker Hub and deploys to port 8080",
        "Runs nginx and creates a volume at port 8080"
      ],
      "correct": "Runs nginx in detached (background) mode and maps host port 8080 to container port 80"
    },
    {
      "question": "What is the purpose of Docker volumes?",
      "options": [
        "To increase container CPU allocation",
        "To persist data generated by and used by Docker containers beyond the container's lifecycle",
        "To share network interfaces between containers",
        "To store Docker images locally"
      ],
      "correct": "To persist data generated by and used by Docker containers beyond the container's lifecycle"
    },
    {
      "question": "What is the difference between a Docker image and a Docker container?",
      "options": [
        "A container is a read-only template; an image is a running instance",
        "An image is a read-only template with layers; a container is a running (or stopped) instance of an image with a writable layer",
        "They are the same thing at different lifecycle stages",
        "An image contains data; a container contains the application code"
      ],
      "correct": "An image is a read-only template with layers; a container is a running (or stopped) instance of an image with a writable layer"
    },
    {
      "question": "What does the following Docker command do?\ndocker build -t myapp:1.0 -f Dockerfile.prod .",
      "options": [
        "Pulls myapp version 1.0 from Docker Hub",
        "Builds a Docker image tagged as myapp:1.0 using Dockerfile.prod in the current directory as the build context",
        "Runs myapp:1.0 container using a production configuration file",
        "Tags an existing image myapp with version 1.0"
      ],
      "correct": "Builds a Docker image tagged as myapp:1.0 using Dockerfile.prod in the current directory as the build context"
    },
    {
      "question": "What is the purpose of a multi-stage build in Docker?",
      "options": [
        "To build multiple images simultaneously",
        "To reduce final image size by using intermediate build stages (e.g., compiling in one stage, copying only artifacts to a smaller runtime image)",
        "To run multiple services in a single container",
        "To build images for multiple platforms at once"
      ],
      "correct": "To reduce final image size by using intermediate build stages (e.g., compiling in one stage, copying only artifacts to a smaller runtime image)"
    },
    {
      "question": "What does the following docker-compose.yml snippet configure?\nservices:\n  web:\n    image: nginx\n    ports:\n      - \"80:80\"\n  db:\n    image: postgres\n    environment:\n      POSTGRES_PASSWORD: secret",
      "options": [
        "Defines one service (web) with nginx and links it to a postgres instance",
        "Defines two services: nginx mapped on port 80 and postgres with a password environment variable; both start together with docker-compose up",
        "Creates two Docker networks and connects web and db to each",
        "Builds custom images for nginx and postgres from local Dockerfiles"
      ],
      "correct": "Defines two services: nginx mapped on port 80 and postgres with a password environment variable; both start together with docker-compose up"
    },
    {
      "question": "What is the difference between 'docker-compose up' and 'docker-compose up --build'?",
      "options": [
        "They are identical",
        "docker-compose up starts services using cached images; docker-compose up --build forces a rebuild of images before starting",
        "docker-compose up --build pulls images from registry; docker-compose up uses local images only",
        "docker-compose up builds and starts; docker-compose up --build only builds without starting"
      ],
      "correct": "docker-compose up starts services using cached images; docker-compose up --build forces a rebuild of images before starting"
    },
    {
      "question": "What is a Docker Registry and how is it different from Docker Hub?",
      "options": [
        "A Docker Registry is a local cache; Docker Hub is the global cache",
        "A Docker Registry is the server-side storage system for Docker images; Docker Hub is Docker's public cloud-hosted registry (one implementation of a registry)",
        "Docker Hub is open-source; a Docker Registry is always proprietary",
        "They are identical terms used interchangeably"
      ],
      "correct": "A Docker Registry is the server-side storage system for Docker images; Docker Hub is Docker's public cloud-hosted registry (one implementation of a registry)"
    },
    {
      "question": "What does 'docker network create --driver bridge my-network' do?",
      "options": [
        "Creates a host-mode network named my-network",
        "Creates a user-defined bridge network named my-network that allows containers to communicate by name",
        "Creates a network that spans multiple Docker hosts",
        "Connects an existing container to a bridge network"
      ],
      "correct": "Creates a user-defined bridge network named my-network that allows containers to communicate by name"
    },
    {
      "question": "What is the difference between the 'bridge', 'host', and 'none' Docker network modes?",
      "options": [
        "bridge: shares host network; host: isolated network; none: default",
        "bridge: isolated network with NAT (default); host: container shares host's network stack directly; none: no networking",
        "host: isolated with port mapping; bridge: shares host network; none: uses overlay",
        "They are all identical in behavior but differ in performance"
      ],
      "correct": "bridge: isolated network with NAT (default); host: container shares host's network stack directly; none: no networking"
    },
    {
      "question": "What is Docker Swarm and how does it relate to Kubernetes?",
      "options": [
        "Docker Swarm is a logging tool; Kubernetes is a monitoring tool",
        "Both are container orchestration platforms; Docker Swarm is Docker's native, simpler orchestrator; Kubernetes is a more feature-rich, widely-adopted orchestrator",
        "Docker Swarm is for single-node deployments; Kubernetes is for multi-cloud only",
        "Kubernetes replaced Docker Swarm in Docker Desktop version 2+"
      ],
      "correct": "Both are container orchestration platforms; Docker Swarm is Docker's native, simpler orchestrator; Kubernetes is a more feature-rich, widely-adopted orchestrator"
    },
    {
      "question": "What does the following command do in Docker Swarm?\ndocker service create --replicas 3 --name web nginx",
      "options": [
        "Creates 3 Docker containers named web locally",
        "Creates a Swarm service named web with 3 replicated nginx containers distributed across the swarm nodes",
        "Builds a nginx image with 3 layers",
        "Starts 3 Docker Compose stacks"
      ],
      "correct": "Creates a Swarm service named web with 3 replicated nginx containers distributed across the swarm nodes"
    },
    {
      "question": "What is the role of the Kubernetes Control Plane?",
      "options": [
        "It runs the application containers and workloads",
        "It manages the cluster state, scheduling, and cluster-level decisions — components include API Server, etcd, Scheduler, and Controller Manager",
        "It provides networking between pods",
        "It stores container images for the cluster"
      ],
      "correct": "It manages the cluster state, scheduling, and cluster-level decisions — components include API Server, etcd, Scheduler, and Controller Manager"
    },
    {
      "question": "What is a Kubernetes Pod?",
      "options": [
        "A virtual machine that runs on Kubernetes nodes",
        "The smallest deployable unit in Kubernetes that can contain one or more containers sharing the same network namespace and storage",
        "A grouping of multiple nodes in a cluster",
        "A Kubernetes service endpoint"
      ],
      "correct": "The smallest deployable unit in Kubernetes that can contain one or more containers sharing the same network namespace and storage"
    },
    {
      "question": "What is the purpose of a Kubernetes ReplicaSet?",
      "options": [
        "To manage rolling updates and rollbacks of Deployments",
        "To ensure a specified number of pod replicas are running at all times, replacing pods that fail or are deleted",
        "To define resource limits for containers",
        "To expose pods to external traffic"
      ],
      "correct": "To ensure a specified number of pod replicas are running at all times, replacing pods that fail or are deleted"
    },
    {
      "question": "What is the correct YAML to create a Kubernetes Pod running nginx?\nWhich field defines the container image?",
      "options": [
        "spec.containers.dockerfile",
        "spec.containers[].image",
        "metadata.image",
        "spec.image"
      ],
      "correct": "spec.containers[].image"
    },
    {
      "question": "What is the difference between a Kubernetes Deployment and a ReplicaSet?",
      "options": [
        "A Deployment manages a ReplicaSet and adds capabilities like rolling updates, rollbacks, and update strategies; ReplicaSet only ensures pod count",
        "ReplicaSet manages Deployments; Deployment only manages individual Pods",
        "They are identical; Deployment is just a newer name for ReplicaSet",
        "Deployments are for stateful apps; ReplicaSets are for stateless apps"
      ],
      "correct": "A Deployment manages a ReplicaSet and adds capabilities like rolling updates, rollbacks, and update strategies; ReplicaSet only ensures pod count"
    },
    {
      "question": "What does 'kubectl rollout undo deployment/myapp' do?",
      "options": [
        "Deletes the myapp deployment",
        "Rolls back the myapp deployment to its previous revision",
        "Pauses the current rollout",
        "Scales the deployment to zero replicas"
      ],
      "correct": "Rolls back the myapp deployment to its previous revision"
    },
    {
      "question": "What is the purpose of a Kubernetes Service?",
      "options": [
        "To schedule pods onto specific nodes",
        "To provide a stable network endpoint (IP and DNS) for accessing a dynamic set of pods, enabling load balancing and service discovery",
        "To define persistent storage for pods",
        "To manage secrets and configuration"
      ],
      "correct": "To provide a stable network endpoint (IP and DNS) for accessing a dynamic set of pods, enabling load balancing and service discovery"
    },
    {
      "question": "What is the difference between ClusterIP, NodePort, and LoadBalancer service types in Kubernetes?",
      "options": [
        "ClusterIP: exposes externally; NodePort: internal only; LoadBalancer: for databases",
        "ClusterIP: internal cluster access only; NodePort: exposes on each node's IP at a static port; LoadBalancer: provisions an external cloud load balancer",
        "LoadBalancer: internal cluster access; NodePort: external cloud LB; ClusterIP: static port on each node",
        "They are all identical; the distinction is only in the YAML syntax"
      ],
      "correct": "ClusterIP: internal cluster access only; NodePort: exposes on each node's IP at a static port; LoadBalancer: provisions an external cloud load balancer"
    },
    {
      "question": "What does the following Kubernetes YAML section define?\nresources:\n  requests:\n    memory: \"64Mi\"\n    cpu: \"250m\"\n  limits:\n    memory: \"128Mi\"\n    cpu: \"500m\"",
      "options": [
        "Node capacity limits for the entire cluster",
        "Resource requests (guaranteed minimum) and limits (maximum allowed) for a container, used by the scheduler and enforced by the kubelet",
        "Autoscaling thresholds for the HorizontalPodAutoscaler",
        "Volume storage size and IOPS limits"
      ],
      "correct": "Resource requests (guaranteed minimum) and limits (maximum allowed) for a container, used by the scheduler and enforced by the kubelet"
    },
    {
      "question": "What is etcd in a Kubernetes cluster?",
      "options": [
        "A container runtime used by Kubernetes",
        "A distributed key-value store that serves as Kubernetes' backing store for all cluster state and configuration data",
        "A monitoring tool for Kubernetes nodes",
        "A Kubernetes plugin for DNS resolution"
      ],
      "correct": "A distributed key-value store that serves as Kubernetes' backing store for all cluster state and configuration data"
    },
    {
      "question": "What is the purpose of a Kubernetes Namespace?",
      "options": [
        "A way to define DNS names for services",
        "A virtual cluster within a physical cluster used to isolate resources, organize workloads, and apply access controls to different teams or environments",
        "A group of nodes with similar hardware",
        "A storage partition for persistent volumes"
      ],
      "correct": "A virtual cluster within a physical cluster used to isolate resources, organize workloads, and apply access controls to different teams or environments"
    },
    {
      "question": "What does 'kubectl apply -f deployment.yaml' do compared to 'kubectl create -f deployment.yaml'?",
      "options": [
        "They are identical",
        "kubectl apply creates or updates the resource (idempotent — safe to rerun); kubectl create fails if the resource already exists",
        "kubectl create is idempotent; kubectl apply fails if the resource already exists",
        "kubectl apply only works with Deployments; kubectl create works with all resource types"
      ],
      "correct": "kubectl apply creates or updates the resource (idempotent — safe to rerun); kubectl create fails if the resource already exists"
    },
    {
      "question": "What is a Kubernetes ConfigMap used for?",
      "options": [
        "Storing sensitive data like passwords and API keys",
        "Storing non-sensitive configuration data as key-value pairs that can be injected into pods as environment variables or mounted as files",
        "Mapping container ports to node ports",
        "Configuring the Kubernetes network plugin"
      ],
      "correct": "Storing non-sensitive configuration data as key-value pairs that can be injected into pods as environment variables or mounted as files"
    },
    {
      "question": "What is the difference between a Kubernetes Secret and a ConfigMap?",
      "options": [
        "Secrets are stored in etcd encrypted by default; ConfigMaps store any data; they are functionally identical",
        "Secrets are intended for sensitive data (stored base64-encoded in etcd, can be encrypted at rest); ConfigMaps are for non-sensitive configuration data",
        "ConfigMaps allow larger data; Secrets have a 1KB limit",
        "Secrets are only available to cluster admins; ConfigMaps are available to all users"
      ],
      "correct": "Secrets are intended for sensitive data (stored base64-encoded in etcd, can be encrypted at rest); ConfigMaps are for non-sensitive configuration data"
    },
    {
      "question": "What does 'kubectl describe pod mypod' show that 'kubectl get pod mypod' does not?",
      "options": [
        "They show identical information",
        "kubectl describe shows detailed info including events, conditions, container statuses, resource limits, and recent logs; kubectl get shows a summary status",
        "kubectl get shows events; kubectl describe shows only metadata",
        "kubectl describe is only for debugging crashed pods"
      ],
      "correct": "kubectl describe shows detailed info including events, conditions, container statuses, resource limits, and recent logs; kubectl get shows a summary status"
    },
    {
      "question": "What is the role of the kube-scheduler in Kubernetes?",
      "options": [
        "It manages the lifecycle of etcd data",
        "It watches for newly created pods with no assigned node and selects the best node based on resource requirements, constraints, and policies",
        "It enforces network policies between pods",
        "It handles rolling updates for Deployments"
      ],
      "correct": "It watches for newly created pods with no assigned node and selects the best node based on resource requirements, constraints, and policies"
    },
    {
      "question": "What is a DaemonSet in Kubernetes?",
      "options": [
        "A set of privileged pods that manage cluster secrets",
        "A controller that ensures exactly one pod runs on every (or selected) node — commonly used for log collectors, monitoring agents, and network plugins",
        "A type of deployment that runs background batch jobs",
        "A service that load-balances traffic across daemon processes"
      ],
      "correct": "A controller that ensures exactly one pod runs on every (or selected) node — commonly used for log collectors, monitoring agents, and network plugins"
    },
    {
      "question": "What does the following kubectl command output?\nkubectl get pods -n production -o wide",
      "options": [
        "Lists all pods across all namespaces in wide format",
        "Lists all pods in the 'production' namespace with extra info like node name and pod IP",
        "Lists production deployments in wide format",
        "Gets all production namespaces with extended labels"
      ],
      "correct": "Lists all pods in the 'production' namespace with extra info like node name and pod IP"
    },
    {
      "question": "What is a Kubernetes Ingress resource?",
      "options": [
        "A type of pod that handles incoming cluster traffic",
        "An API object that manages external HTTP/HTTPS access to services, providing routing rules, SSL termination, and name-based virtual hosting",
        "A firewall rule for blocking external traffic",
        "A load balancer service type that only works on-premises"
      ],
      "correct": "An API object that manages external HTTP/HTTPS access to services, providing routing rules, SSL termination, and name-based virtual hosting"
    },
    {
      "question": "What is the purpose of the kubelet on a Kubernetes worker node?",
      "options": [
        "It runs the Kubernetes API server on worker nodes",
        "It is the node agent that ensures containers described in PodSpecs are running and healthy, communicating with the control plane",
        "It manages the cluster's DNS resolution",
        "It provides a container runtime interface for scheduling"
      ],
      "correct": "It is the node agent that ensures containers described in PodSpecs are running and healthy, communicating with the control plane"
    },
    {
      "question": "How do you set up a multi-node Kubernetes cluster using kubeadm? What is the first step on the master node?",
      "options": [
        "kubectl init --master",
        "kubeadm init (with optional --pod-network-cidr flag), then configure kubectl with the generated kubeconfig",
        "kubeadm bootstrap --master --flannel",
        "systemctl start kubernetes-master"
      ],
      "correct": "kubeadm init (with optional --pod-network-cidr flag), then configure kubectl with the generated kubeconfig"
    },
    {
      "question": "What command would you use to join a worker node to a kubeadm-initialized cluster?",
      "options": [
        "kubectl node add --master <ip>",
        "kubeadm join <master-ip>:<port> --token <token> --discovery-token-ca-cert-hash sha256:<hash>",
        "kubeadm connect --cluster <cluster-name>",
        "kubectl join --node <worker-ip>"
      ],
      "correct": "kubeadm join <master-ip>:<port> --token <token> --discovery-token-ca-cert-hash sha256:<hash>"
    },
    {
      "question": "What is Ansible and what makes it 'agentless'?",
      "options": [
        "Ansible is a container orchestration tool; agentless means it doesn't need containers",
        "Ansible is a configuration management and automation tool; agentless means it connects to managed nodes via SSH (or WinRM) without installing any agent software on them",
        "Ansible is agentless because it uses REST APIs instead of CLI",
        "Ansible runs agents that install themselves and self-destruct after execution"
      ],
      "correct": "Ansible is a configuration management and automation tool; agentless means it connects to managed nodes via SSH (or WinRM) without installing any agent software on them"
    },
    {
      "question": "What is an Ansible Playbook?",
      "options": [
        "A binary executable that runs Ansible commands",
        "A YAML file that defines a set of plays (ordered sets of tasks) to be executed on specified hosts",
        "A Python script that Ansible generates automatically",
        "A GUI tool for managing Ansible inventories"
      ],
      "correct": "A YAML file that defines a set of plays (ordered sets of tasks) to be executed on specified hosts"
    },
    {
      "question": "What is the purpose of the Ansible Inventory file?",
      "options": [
        "It lists all Ansible modules available for use",
        "It defines the hosts and groups of hosts on which Ansible will run playbooks, along with connection variables",
        "It stores encrypted secrets like passwords and SSH keys",
        "It tracks the execution history of Ansible playbooks"
      ],
      "correct": "It defines the hosts and groups of hosts on which Ansible will run playbooks, along with connection variables"
    },
    {
      "question": "What does the following Ansible task do?\n- name: Install nginx\n  apt:\n    name: nginx\n    state: present",
      "options": [
        "Removes nginx if it is installed",
        "Installs the nginx package using apt if not already present, making the task idempotent",
        "Downloads the nginx source code and compiles it",
        "Starts the nginx service after installation"
      ],
      "correct": "Installs the nginx package using apt if not already present, making the task idempotent"
    },
    {
      "question": "What is idempotency in Ansible and why is it important?",
      "options": [
        "Idempotency means tasks always run regardless of current state, ensuring fresh configuration",
        "Idempotency means running a playbook multiple times produces the same result as running it once — Ansible only makes changes when needed, preventing unintended drift",
        "Idempotency means Ansible tasks run in parallel to speed up execution",
        "Idempotency means tasks can be rolled back automatically"
      ],
      "correct": "Idempotency means running a playbook multiple times produces the same result as running it once — Ansible only makes changes when needed, preventing unintended drift"
    },
    {
      "question": "What are Ansible Roles used for?",
      "options": [
        "Defining user permissions within Ansible Tower",
        "Organizing and reusing related tasks, variables, files, and templates in a standardized directory structure for modular playbooks",
        "Assigning tasks to specific Ansible users",
        "Defining the execution order of playbooks"
      ],
      "correct": "Organizing and reusing related tasks, variables, files, and templates in a standardized directory structure for modular playbooks"
    },
    {
      "question": "What does the 'ansible-vault encrypt secrets.yml' command do?",
      "options": [
        "Decrypts an already encrypted file",
        "Encrypts the secrets.yml file so sensitive data (passwords, keys) can be safely stored in version control",
        "Creates a new empty vault and imports secrets.yml",
        "Validates the syntax of secrets.yml for security issues"
      ],
      "correct": "Encrypts the secrets.yml file so sensitive data (passwords, keys) can be safely stored in version control"
    },
    {
      "question": "What is the difference between an Ansible 'task' and an Ansible 'handler'?",
      "options": [
        "Tasks run once at the end of a play; handlers run at every step",
        "Tasks execute in order during a play; handlers are triggered by 'notify' and run only once at the end of a play if notified — commonly used for restarting services",
        "Handlers execute conditionally based on variables; tasks always execute",
        "They are identical; handlers are just tasks with a different name"
      ],
      "correct": "Tasks execute in order during a play; handlers are triggered by 'notify' and run only once at the end of a play if notified — commonly used for restarting services"
    },
    {
      "question": "What does the following Ansible snippet demonstrate?\n- name: Deploy config\n  template:\n    src: nginx.conf.j2\n    dest: /etc/nginx/nginx.conf\n  notify: restart nginx",
      "options": [
        "Copies a static file to the destination and starts nginx",
        "Renders a Jinja2 template with variable substitution and deploys it; notifies the 'restart nginx' handler if the file changes",
        "Creates a new nginx.conf from scratch using builtin defaults",
        "Downloads nginx.conf from a remote URL and saves it locally"
      ],
      "correct": "Renders a Jinja2 template with variable substitution and deploys it; notifies the 'restart nginx' handler if the file changes"
    },
    {
      "question": "Which Ansible module is used to run arbitrary shell commands on remote hosts?",
      "options": [
        "command (for simple commands) and shell (for commands requiring shell features like pipes and redirects)",
        "execute",
        "run",
        "bash"
      ],
      "correct": "command (for simple commands) and shell (for commands requiring shell features like pipes and redirects)"
    },
    {
      "question": "What is CI/CD and what is the difference between Continuous Delivery and Continuous Deployment?",
      "options": [
        "They are identical; the terms are used interchangeably",
        "CI automates integration; CD (Delivery) automates building to a staging environment requiring manual approval to production; CD (Deployment) automatically deploys to production without manual approval",
        "Continuous Delivery deploys to production automatically; Continuous Deployment requires manual approval",
        "CI is a Docker concept; CD is a Kubernetes concept"
      ],
      "correct": "CI automates integration; CD (Delivery) automates building to a staging environment requiring manual approval to production; CD (Deployment) automatically deploys to production without manual approval"
    },
    {
      "question": "What is Jenkins and what is its primary role in a CI/CD pipeline?",
      "options": [
        "Jenkins is a container runtime for running CI jobs",
        "Jenkins is an open-source automation server that orchestrates CI/CD pipelines — building, testing, and deploying applications triggered by code changes",
        "Jenkins is a code repository similar to GitHub",
        "Jenkins is a monitoring tool for Kubernetes deployments"
      ],
      "correct": "Jenkins is an open-source automation server that orchestrates CI/CD pipelines — building, testing, and deploying applications triggered by code changes"
    },
    {
      "question": "What is a Jenkinsfile and what are its two main syntaxes?",
      "options": [
        "A Jenkins configuration file in XML; syntaxes are freestyle and pipeline",
        "A text file defining a Jenkins pipeline as code; supports Declarative Pipeline (structured, opinionated) and Scripted Pipeline (Groovy-based, flexible)",
        "A YAML file for defining Jenkins jobs; syntaxes are sequential and parallel",
        "A JSON file for configuring Jenkins plugins; syntaxes are simple and advanced"
      ],
      "correct": "A text file defining a Jenkins pipeline as code; supports Declarative Pipeline (structured, opinionated) and Scripted Pipeline (Groovy-based, flexible)"
    },
    {
      "question": "What is the purpose of Maven in a CI/CD pipeline?",
      "options": [
        "Maven is a container runtime used to build Docker images",
        "Maven is a Java build and dependency management tool that compiles code, runs tests, and packages applications (e.g., into JARs/WARs) in a CI pipeline",
        "Maven is a version control tool similar to Git",
        "Maven orchestrates the deployment of applications to Kubernetes"
      ],
      "correct": "Maven is a Java build and dependency management tool that compiles code, runs tests, and packages applications (e.g., into JARs/WARs) in a CI pipeline"
    },
    {
      "question": "In a Jenkins pipeline, what does the following stage do?\nstage('Build') {\n    steps {\n        sh 'mvn clean package -DskipTests'\n    }\n}",
      "options": [
        "Runs unit tests and packages the application",
        "Compiles and packages the Maven project into a JAR/WAR while skipping test execution",
        "Cleans the Docker image and pushes to registry",
        "Deploys the package to a Tomcat server"
      ],
      "correct": "Compiles and packages the Maven project into a JAR/WAR while skipping test execution"
    },
    {
      "question": "What is the role of Apache Tomcat in a CI/CD pipeline?",
      "options": [
        "Tomcat is a build tool that compiles Java applications",
        "Tomcat is a Java Servlet/JSP web server and application container used to deploy and serve Java web applications (WARs) as part of a CD pipeline",
        "Tomcat is a container orchestrator for Java microservices",
        "Tomcat manages Jenkins job queues"
      ],
      "correct": "Tomcat is a Java Servlet/JSP web server and application container used to deploy and serve Java web applications (WARs) as part of a CD pipeline"
    },
    {
      "question": "In a Jenkins pipeline integrating Docker, what does the following step do?\nstage('Docker Build & Push') {\n    steps {\n        sh 'docker build -t myrepo/myapp:${BUILD_NUMBER} .'\n        sh 'docker push myrepo/myapp:${BUILD_NUMBER}'\n    }\n}",
      "options": [
        "Pulls a Docker image and tests it",
        "Builds a Docker image tagged with the Jenkins build number and pushes it to a Docker registry",
        "Builds and immediately deploys the container to production",
        "Runs the application in Docker and captures output for testing"
      ],
      "correct": "Builds a Docker image tagged with the Jenkins build number and pushes it to a Docker registry"
    },
    {
      "question": "What is the purpose of the 'deploy' stage in a Jenkins pipeline that uses kubectl?",
      "options": [
        "To build and test the Kubernetes YAML files",
        "To apply Kubernetes manifests (via kubectl apply) to update deployments in the cluster with the newly built image",
        "To scale down existing deployments before the new version is ready",
        "To validate that the Kubernetes cluster is running"
      ],
      "correct": "To apply Kubernetes manifests (via kubectl apply) to update deployments in the cluster with the newly built image"
    },
    {
      "question": "What is a Jenkins agent (node) in the context of a distributed build environment?",
      "options": [
        "A Jenkins plugin that monitors pipeline execution",
        "A machine (physical, VM, or container) that connects to the Jenkins controller and executes build jobs, enabling parallel and distributed builds",
        "The Jenkins server itself running all pipelines",
        "An Ansible host managed by Jenkins for deployments"
      ],
      "correct": "A machine (physical, VM, or container) that connects to the Jenkins controller and executes build jobs, enabling parallel and distributed builds"
    },
    {
      "question": "What does the following Declarative Jenkinsfile section configure?\nenvironment {\n    DOCKER_REGISTRY = 'docker.io/myuser'\n    IMAGE_TAG = \"${env.BUILD_NUMBER}\"\n}",
      "options": [
        "Defines Docker runtime settings for the Jenkins agent",
        "Declares pipeline-level environment variables accessible to all stages as DOCKER_REGISTRY and a dynamic IMAGE_TAG using the Jenkins build number",
        "Sets environment variables only for the first stage",
        "Configures the Jenkins controller's Docker plugin settings"
      ],
      "correct": "Declares pipeline-level environment variables accessible to all stages as DOCKER_REGISTRY and a dynamic IMAGE_TAG using the Jenkins build number"
    },
    {
      "question": "In a Jenkins-Ansible-Docker pipeline, what is the typical sequence of stages?",
      "options": [
        "Deploy → Build → Test → Push",
        "Code Checkout → Build (Maven/compile) → Test → Docker Build → Docker Push → Ansible Deploy",
        "Docker Pull → Ansible Install → Jenkins Build → Push to Git",
        "Git Clone → Docker Run → Test → Kubernetes Apply"
      ],
      "correct": "Code Checkout → Build (Maven/compile) → Test → Docker Build → Docker Push → Ansible Deploy"
    },
    {
      "question": "What is the purpose of Jenkins Credentials (Manage Credentials)?",
      "options": [
        "To manage Jenkins user accounts and RBAC",
        "To securely store and inject sensitive data (SSH keys, passwords, tokens) into pipelines without exposing them in plaintext in Jenkinsfiles",
        "To configure Jenkins agent connection credentials",
        "To store Kubernetes kubeconfig files only"
      ],
      "correct": "To securely store and inject sensitive data (SSH keys, passwords, tokens) into pipelines without exposing them in plaintext in Jenkinsfiles"
    },
    {
      "question": "What is the difference between 'docker stop' and 'docker kill'?",
      "options": [
        "docker kill gracefully shuts down a container; docker stop forcefully terminates it",
        "docker stop sends SIGTERM (graceful shutdown with a timeout then SIGKILL); docker kill sends SIGKILL (immediate termination by default)",
        "docker stop removes the container; docker kill only stops it",
        "They are identical commands"
      ],
      "correct": "docker stop sends SIGTERM (graceful shutdown with a timeout then SIGKILL); docker kill sends SIGKILL (immediate termination by default)"
    },
    {
      "question": "What does 'docker system prune -a' do?",
      "options": [
        "Removes only stopped containers",
        "Removes all stopped containers, unused networks, dangling images, and all unused images (not just dangling ones) to free disk space",
        "Removes all running containers forcefully",
        "Resets Docker to factory settings"
      ],
      "correct": "Removes all stopped containers, unused networks, dangling images, and all unused images (not just dangling ones) to free disk space"
    },
    {
      "question": "What is a 'dangling' Docker image?",
      "options": [
        "An image that is currently running in a container",
        "An untagged image layer that is no longer referenced by any tagged image, typically left after rebuilding an image with the same tag",
        "An image with a broken manifest",
        "An image stored in a private registry without a valid SSL certificate"
      ],
      "correct": "An untagged image layer that is no longer referenced by any tagged image, typically left after rebuilding an image with the same tag"
    },
    {
      "question": "What is the purpose of the .dockerignore file?",
      "options": [
        "It prevents Docker from running on certain directories",
        "It specifies files and directories to exclude from the Docker build context, reducing build time and preventing sensitive files from being sent to the daemon",
        "It lists images that should not be pulled from Docker Hub",
        "It ignores Docker daemon errors during builds"
      ],
      "correct": "It specifies files and directories to exclude from the Docker build context, reducing build time and preventing sensitive files from being sent to the daemon"
    },
    {
      "question": "What does 'docker inspect <container_id>' return?",
      "options": [
        "The container's live resource usage statistics",
        "A JSON object with detailed low-level information about the container including its configuration, network settings, mounts, and state",
        "The container's application logs",
        "A list of all processes running inside the container"
      ],
      "correct": "A JSON object with detailed low-level information about the container including its configuration, network settings, mounts, and state"
    },
    {
      "question": "In Kubernetes, what is a PersistentVolume (PV) and PersistentVolumeClaim (PVC)?",
      "options": [
        "PV is the storage request from a pod; PVC is the actual storage resource",
        "PV is a cluster-level storage resource provisioned by an admin; PVC is a user's request for storage that binds to an appropriate PV",
        "They are identical; PVC is just the newer API version of PV",
        "PV stores ConfigMaps; PVC stores Secrets"
      ],
      "correct": "PV is a cluster-level storage resource provisioned by an admin; PVC is a user's request for storage that binds to an appropriate PV"
    },
    {
      "question": "What is a Kubernetes StatefulSet and when would you use it instead of a Deployment?",
      "options": [
        "StatefulSet is used for any application that requires more than 3 replicas",
        "StatefulSet provides stable network identities and persistent storage for each pod, ordered deployment/scaling — ideal for stateful apps like databases",
        "StatefulSet is a deprecated feature replaced by Deployments with PVCs",
        "StatefulSet is only available in enterprise Kubernetes distributions"
      ],
      "correct": "StatefulSet provides stable network identities and persistent storage for each pod, ordered deployment/scaling — ideal for stateful apps like databases"
    },
    {
      "question": "What is Kubernetes Horizontal Pod Autoscaling (HPA)?",
      "options": [
        "Automatically adjusting the resource limits of a single pod",
        "Automatically scaling the number of pod replicas in a Deployment/ReplicaSet based on observed CPU utilization or custom metrics",
        "Adding more nodes to the cluster when resource usage is high",
        "Vertically scaling a pod by increasing its CPU and memory limits"
      ],
      "correct": "Automatically scaling the number of pod replicas in a Deployment/ReplicaSet based on observed CPU utilization or custom metrics"
    },
    {
      "question": "What does the following Kubernetes liveness probe do?\nlivenessProbe:\n  httpGet:\n    path: /health\n    port: 8080\n  initialDelaySeconds: 10\n  periodSeconds: 5",
      "options": [
        "Checks if the container is ready to receive traffic every 5 seconds",
        "Sends an HTTP GET to /health on port 8080 every 5 seconds (after an initial 10s delay); if it fails, the kubelet restarts the container",
        "Logs the container health status every 5 seconds",
        "Terminates the pod if /health returns anything other than 404"
      ],
      "correct": "Sends an HTTP GET to /health on port 8080 every 5 seconds (after an initial 10s delay); if it fails, the kubelet restarts the container"
    },
    {
      "question": "What is the difference between a liveness probe and a readiness probe in Kubernetes?",
      "options": [
        "They are identical; readiness is the old name for liveness",
        "Liveness probe determines if a container should be restarted (unhealthy); readiness probe determines if a container is ready to receive traffic (if not ready, removed from Service endpoints)",
        "Readiness probe restarts the container; liveness probe removes it from the service",
        "Liveness probes only work with HTTP; readiness probes work with TCP and exec commands"
      ],
      "correct": "Liveness probe determines if a container should be restarted (unhealthy); readiness probe determines if a container is ready to receive traffic (if not ready, removed from Service endpoints)"
    },
    {
      "question": "What is the purpose of Kubernetes RBAC (Role-Based Access Control)?",
      "options": [
        "To control network traffic between pods based on roles",
        "To regulate who can perform which actions on which Kubernetes API resources using Roles, ClusterRoles, RoleBindings, and ClusterRoleBindings",
        "To assign CPU and memory quotas to namespaces",
        "To manage container image pull permissions from private registries"
      ],
      "correct": "To regulate who can perform which actions on which Kubernetes API resources using Roles, ClusterRoles, RoleBindings, and ClusterRoleBindings"
    },
    {
      "question": "What is Docker's overlay2 storage driver and why is it significant?",
      "options": [
        "It is a legacy storage driver replaced by aufs",
        "It is the recommended default Linux storage driver that efficiently manages image layers using copy-on-write semantics with minimal disk space usage",
        "It provides encrypted storage for sensitive container data",
        "It enables cross-host container storage without a volume plugin"
      ],
      "correct": "It is the recommended default Linux storage driver that efficiently manages image layers using copy-on-write semantics with minimal disk space usage"
    },
    {
      "question": "What does the following docker-compose.yml 'depends_on' option do?\nservices:\n  web:\n    image: myapp\n    depends_on:\n      - db\n  db:\n    image: postgres",
      "options": [
        "Ensures the db service's application is fully initialized before web starts",
        "Ensures Docker Compose starts the db container before the web container, but does NOT wait for db to be ready/healthy",
        "Creates a network link between web and db",
        "Prevents web from running if db exits with an error"
      ],
      "correct": "Ensures Docker Compose starts the db container before the web container, but does NOT wait for db to be ready/healthy"
    },
    {
      "question": "What is a Jenkins webhook and why is it used?",
      "options": [
        "A Jenkins plugin for connecting to Docker registries",
        "A mechanism where GitHub/GitLab sends an HTTP POST to Jenkins when events (like a push) occur, triggering an automatic pipeline build without polling",
        "A Jenkins security feature for validating incoming API calls",
        "A way to notify developers when builds fail"
      ],
      "correct": "A mechanism where GitHub/GitLab sends an HTTP POST to Jenkins when events (like a push) occur, triggering an automatic pipeline build without polling"
    },
    {
      "question": "In a Jenkins pipeline, what does the 'post' block do?\npost {\n  success { mail to: 'team@company.com', subject: 'Build Passed' }\n  failure { slackSend message: 'Build Failed!' }\n}",
      "options": [
        "Defines pre-build steps that run before any stage",
        "Defines post-build actions that run after the pipeline completes, conditionally based on build status (success, failure, always, unstable)",
        "Configures Jenkins notifications for manual approval gates",
        "Runs cleanup tasks only when the pipeline is aborted"
      ],
      "correct": "Defines post-build actions that run after the pipeline completes, conditionally based on build status (success, failure, always, unstable)"
    },
    {
      "question": "What is the purpose of Ansible's 'when' conditional in a task?\n- name: Start nginx\n  service:\n    name: nginx\n    state: started\n  when: ansible_os_family == 'Debian'",
      "options": [
        "Runs the task when the playbook starts",
        "Conditionally executes the task only when the target host's OS family is Debian, enabling conditional logic in playbooks",
        "Runs the task only on the first execution",
        "Skips the task if nginx is already installed"
      ],
      "correct": "Conditionally executes the task only when the target host's OS family is Debian, enabling conditional logic in playbooks"
    },
    {
      "question": "What is 'git bisect' used for?",
      "options": [
        "Splitting a commit into two smaller commits",
        "Using binary search through commit history to find the specific commit that introduced a bug",
        "Dividing a repository into two separate repositories",
        "Merging two branches by finding the midpoint commit"
      ],
      "correct": "Using binary search through commit history to find the specific commit that introduced a bug"
    },
    {
      "question": "What does the EXPOSE instruction in a Dockerfile do?",
      "options": [
        "It automatically publishes the port to the host machine",
        "It documents which port(s) the container listens on at runtime; it does NOT actually publish the port — that requires -p in docker run",
        "It opens a firewall rule for the specified port",
        "It creates a network binding between the container and the host on the specified port"
      ],
      "correct": "It documents which port(s) the container listens on at runtime; it does NOT actually publish the port — that requires -p in docker run"
    },
    {
      "question": "What is the Kubernetes kube-proxy component responsible for?",
      "options": [
        "Proxying kubectl commands to the API server",
        "Maintaining network rules on nodes (using iptables/IPVS) to enable communication to pods across the cluster and implement Service load balancing",
        "Proxying container image pulls from the registry",
        "Encrypting traffic between pods"
      ],
      "correct": "Maintaining network rules on nodes (using iptables/IPVS) to enable communication to pods across the cluster and implement Service load balancing"
    },
    {
      "question": "What is the difference between 'git clone' and 'git init'?",
      "options": [
        "git init creates a new local repository; git clone creates a copy of an existing remote repository locally",
        "git clone initializes a repository; git init copies a remote repository",
        "They are identical; git init is the older command",
        "git init creates a bare repository; git clone creates a normal repository"
      ],
      "correct": "git init creates a new local repository; git clone creates a copy of an existing remote repository locally"
    },
    {
      "question": "What is an Ansible 'fact' and how is it collected?",
      "options": [
        "A hardcoded variable defined in the inventory file",
        "System information about managed nodes (OS, IP, memory, etc.) automatically gathered at the start of a playbook run via the 'setup' module (gather_facts: yes)",
        "A user-defined variable stored in group_vars",
        "An Ansible module output that persists between playbook runs"
      ],
      "correct": "System information about managed nodes (OS, IP, memory, etc.) automatically gathered at the start of a playbook run via the 'setup' module (gather_facts: yes)"
    },
    {
      "question": "What does the following Kubernetes command do?\nkubectl scale deployment myapp --replicas=5",
      "options": [
        "Sets a maximum of 5 pods for autoscaling",
        "Immediately scales the myapp Deployment to run exactly 5 pod replicas",
        "Scales the cluster to 5 nodes",
        "Sets the minimum number of pods to 5"
      ],
      "correct": "Immediately scales the myapp Deployment to run exactly 5 pod replicas"
    },
    {
      "question": "What is the purpose of the ARG instruction in a Dockerfile vs ENV?",
      "options": [
        "ARG is available only at runtime; ENV is available only at build time",
        "ARG defines build-time variables passed with --build-arg (not available in running container); ENV defines environment variables available both at build time and in the running container",
        "They are identical; ARG is for numeric values, ENV for strings",
        "ENV encrypts values; ARG stores them in plaintext"
      ],
      "correct": "ARG defines build-time variables passed with --build-arg (not available in running container); ENV defines environment variables available both at build time and in the running container"
    },
    {
      "question": "In Ansible, what is the difference between 'copy' and 'template' modules?",
      "options": [
        "copy transfers static files as-is to remote hosts; template renders Jinja2 template files with variable substitution before transferring",
        "template copies files faster; copy supports Jinja2 templating",
        "copy works for directories; template works only for single files",
        "They are identical; template is the deprecated version of copy"
      ],
      "correct": "copy transfers static files as-is to remote hosts; template renders Jinja2 template files with variable substitution before transferring"
    },
    {
      "question": "What does 'kubectl port-forward pod/mypod 8080:80' do?",
      "options": [
        "Permanently exposes pod port 80 on the host at port 8080",
        "Creates a temporary tunnel that forwards local port 8080 to port 80 on the pod for debugging, without creating a Service",
        "Updates the pod's containerPort to 8080",
        "Creates a NodePort service mapping port 80 to 8080"
      ],
      "correct": "Creates a temporary tunnel that forwards local port 8080 to port 80 on the pod for debugging, without creating a Service"
    },
    {
      "question": "What is the purpose of the '--record' flag in older kubectl commands (e.g., kubectl apply --record)?",
      "options": [
        "It saves the kubectl output to a log file",
        "It annotates the resource with the command used, preserving it in the rollout history for auditing — deprecated in newer Kubernetes versions",
        "It enables verbose logging for the API server",
        "It records the current cluster state as a backup"
      ],
      "correct": "It annotates the resource with the command used, preserving it in the rollout history for auditing — deprecated in newer Kubernetes versions"
    },
    {
      "question": "What does the following Jenkins pipeline code demonstrate?\nstage('Deploy to Kubernetes') {\n    steps {\n        withKubeConfig([credentialsId: 'k8s-cred']) {\n            sh 'kubectl set image deployment/myapp myapp=myrepo/myapp:${BUILD_NUMBER}'\n        }\n    }\n}",
      "options": [
        "Builds a Kubernetes image from scratch and deploys it",
        "Uses stored Jenkins credentials to authenticate with Kubernetes and performs a rolling update of the myapp deployment to the newly built image",
        "Creates a new Kubernetes cluster and deploys the application",
        "Pulls the image from Kubernetes and caches it in Jenkins"
      ],
      "correct": "Uses stored Jenkins credentials to authenticate with Kubernetes and performs a rolling update of the myapp deployment to the newly built image"
    },
    {
      "question": "What is the Git 'upstream' in the context of a forked repository?",
      "options": [
        "The main production branch of the forked repository",
        "The original repository from which the fork was created, typically added as a remote to sync changes: git remote add upstream <original-url>",
        "The remote named 'origin' on the forked repository",
        "The GitHub Actions workflow that syncs forks automatically"
      ],
      "correct": "The original repository from which the fork was created, typically added as a remote to sync changes: git remote add upstream <original-url>"
    },
    {
      "question": "What is the Kubernetes concept of 'taints and tolerations'?",
      "options": [
        "Taints allow pods to prefer certain nodes; tolerations repel pods from nodes",
        "Taints are applied to nodes to repel pods; tolerations are applied to pods to allow them to be scheduled on tainted nodes",
        "Taints define pod priority; tolerations define pod resource limits",
        "They are network policies that control ingress and egress traffic"
      ],
      "correct": "Taints are applied to nodes to repel pods; tolerations are applied to pods to allow them to be scheduled on tainted nodes"
    },
    {
      "question": "What is the purpose of 'docker-compose down -v'?",
      "options": [
        "Stops all containers and removes named/anonymous volumes defined in the compose file, completely cleaning up the environment",
        "Stops containers but keeps volumes intact",
        "Scales all services down to zero replicas",
        "Removes only the networks created by docker-compose up"
      ],
      "correct": "Stops all containers and removes named/anonymous volumes defined in the compose file, completely cleaning up the environment"
    },
    {
      "question": "In a Jenkins-Docker CI/CD pipeline, why would you mount the Docker socket (/var/run/docker.sock) into the Jenkins agent container?",
      "options": [
        "To give the Jenkins container access to the host filesystem",
        "To allow the Jenkins agent container to communicate with the host's Docker daemon so it can build and push Docker images from within a container",
        "To share Jenkins build artifacts with other containers",
        "To enable Jenkins to access Kubernetes cluster configuration"
      ],
      "correct": "To allow the Jenkins agent container to communicate with the host's Docker daemon so it can build and push Docker images from within a container"
    },
    {
      "question": "What is the difference between Ansible 'block' and 'include_tasks'?",
      "options": [
        "block groups tasks together enabling shared error handling (rescue/always); include_tasks dynamically includes a separate task file at runtime",
        "include_tasks is the block equivalent with error handling; block includes external task files",
        "They are identical in function",
        "block is used for looping; include_tasks is used for conditional execution"
      ],
      "correct": "block groups tasks together enabling shared error handling (rescue/always); include_tasks dynamically includes a separate task file at runtime"
    },
    {
      "question": "What does the following Kubernetes YAML define?\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: myapp-hpa\nspec:\n  scaleTargetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: myapp\n  minReplicas: 2\n  maxReplicas: 10\n  metrics:\n  - type: Resource\n    resource:\n      name: cpu\n      target:\n        type: Utilization\n        averageUtilization: 70",
      "options": [
        "A static Deployment with exactly 10 replicas",
        "A HorizontalPodAutoscaler that scales the myapp Deployment between 2 and 10 replicas, targeting 70% average CPU utilization",
        "A resource quota limiting myapp to 70% CPU usage",
        "A scheduled cron job that scales myapp twice daily"
      ],
      "correct": "A HorizontalPodAutoscaler that scales the myapp Deployment between 2 and 10 replicas, targeting 70% average CPU utilization"
    }
  ],
  "html_css": [
    {
      "question": "What is the correct HTML5 doctype declaration?",
      "options": [
        "<!DOCTYPE html PUBLIC \"-//W3C//DTD HTML 5.0//EN\">",
        "<!DOCTYPE html>",
        "<!DOCTYPE HTML5>",
        "<doctype html>"
      ],
      "correct": "<!DOCTYPE html>"
    },
    {
      "question": "Which of the following correctly describes the difference between an HTML element and an HTML tag?",
      "options": [
        "They are identical terms and can be used interchangeably",
        "A tag is just the opening marker; an element includes the opening tag, content, and closing tag",
        "An element is only the text content inside the tags",
        "A tag includes both the opening and closing markers; an element is only the opening marker"
      ],
      "correct": "A tag is just the opening marker; an element includes the opening tag, content, and closing tag"
    },
    {
      "question": "What will be the rendered output of: <h1>Hello <span style='display:none'>World</span></h1>?",
      "options": [
        "Hello World",
        "Hello",
        "Hello  (with extra space)",
        "An error is thrown"
      ],
      "correct": "Hello"
    },
    {
      "question": "Which attribute is mandatory for an <img> element to be considered accessible?",
      "options": [
        "title",
        "src",
        "alt",
        "aria-label"
      ],
      "correct": "alt"
    },
    {
      "question": "In the HTML parent/child structure, which statement is correct about sibling elements?",
      "options": [
        "Siblings share the same parent element",
        "Siblings are elements nested inside each other",
        "A sibling is always the first child of its parent",
        "Siblings must be the same HTML tag type"
      ],
      "correct": "Siblings share the same parent element"
    },
    {
      "question": "What is the correct way to open a hyperlink in a new browser tab?",
      "options": [
        "<a href='url' window='new'>",
        "<a href='url' target='_blank'>",
        "<a href='url' open='tab'>",
        "<a href='url' target='new-tab'>"
      ],
      "correct": "<a href='url' target='_blank'>"
    },
    {
      "question": "Which HTML element should be used to represent a list where the order of items does NOT matter?",
      "options": [
        "<ol>",
        "<dl>",
        "<ul>",
        "<list>"
      ],
      "correct": "<ul>"
    },
    {
      "question": "Given this HTML: <ol start='5' reversed><li>Item</li><li>Item</li></ol>, what numbers will the list items display?",
      "options": [
        "5, 6",
        "1, 2",
        "5, 4",
        "4, 5"
      ],
      "correct": "5, 4"
    },
    {
      "question": "Which is the correct HTML to create a table cell that spans 2 columns and 2 rows?",
      "options": [
        "<td colspan='2' rowspan='2'>",
        "<td colspread='2' rowspread='2'>",
        "<td span-col='2' span-row='2'>",
        "<td columns='2' rows='2'>"
      ],
      "correct": "<td colspan='2' rowspan='2'>"
    },
    {
      "question": "What is the purpose of the <caption> element inside a <table>?",
      "options": [
        "It adds a tooltip to the table on hover",
        "It provides a title or description for the table, aiding accessibility",
        "It defines the table's column headers",
        "It styles the table border"
      ],
      "correct": "It provides a title or description for the table, aiding accessibility"
    },
    {
      "question": "Which form element attribute prevents a user from submitting a form if the field is empty, without using JavaScript?",
      "options": [
        "validate='true'",
        "mandatory",
        "required",
        "notnull"
      ],
      "correct": "required"
    },
    {
      "question": "What is the difference between <input type='submit'> and <button type='submit'>?",
      "options": [
        "They are functionally identical with no differences",
        "<button> can contain HTML content (icons, bold text) while <input> only shows plain text",
        "<input type='submit'> works without a form; <button> requires a form parent",
        "<button> always uses GET method; <input type='submit'> uses POST"
      ],
      "correct": "<button> can contain HTML content (icons, bold text) while <input> only shows plain text"
    },
    {
      "question": "In HTML, what is the correct use of the <fieldset> and <legend> elements?",
      "options": [
        "<fieldset> groups related form controls; <legend> provides a caption for the group",
        "<fieldset> adds a border to inputs; <legend> labels individual inputs",
        "<legend> groups form elements; <fieldset> labels the group",
        "<fieldset> is used for layout; <legend> is its heading tag"
      ],
      "correct": "<fieldset> groups related form controls; <legend> provides a caption for the group"
    },
    {
      "question": "What does the 'for' attribute in a <label> element do?",
      "options": [
        "It iterates over form inputs like a for loop",
        "It applies a CSS class to the input it references",
        "It programmatically associates the label with the input whose id matches the 'for' value",
        "It sets the default value for the associated input"
      ],
      "correct": "It programmatically associates the label with the input whose id matches the 'for' value"
    },
    {
      "question": "What is the semantic difference between <strong> and <b>?",
      "options": [
        "Both are identical; <b> is just an older version of <strong>",
        "<strong> indicates strong importance; <b> is for stylistic bold with no implied importance",
        "<b> indicates strong importance; <strong> is for stylistic bold",
        "<strong> is block-level; <b> is inline"
      ],
      "correct": "<strong> indicates strong importance; <b> is for stylistic bold with no implied importance"
    },
    {
      "question": "Which HTML element is used to define an abbreviation and provide its full expansion?",
      "options": [
        "<acronym>",
        "<dfn>",
        "<abbr>",
        "<short>"
      ],
      "correct": "<abbr>"
    },
    {
      "question": "What is the correct use of the HTML <address> element?",
      "options": [
        "It is used for any mailing address on the page",
        "It provides contact information for its nearest <article> or <body> ancestor",
        "It is only for email addresses",
        "It creates a clickable address that opens Google Maps"
      ],
      "correct": "It provides contact information for its nearest <article> or <body> ancestor"
    },
    {
      "question": "The HTML <time> element with the attribute datetime='2025-08-15' is best described as:",
      "options": [
        "Displaying a countdown timer on the page",
        "Providing a machine-readable date to improve SEO and accessibility",
        "Automatically formatting the visible date based on user's locale",
        "Setting a deadline for form submission"
      ],
      "correct": "Providing a machine-readable date to improve SEO and accessibility"
    },
    {
      "question": "What is the purpose of the <aside> element in HTML5?",
      "options": [
        "It must always appear in a sidebar column of a page layout",
        "It represents content tangentially related to the content around it, like a sidebar or callout",
        "It is a non-semantic container identical to <div>",
        "It is used for hidden content not visible to the user"
      ],
      "correct": "It represents content tangentially related to the content around it, like a sidebar or callout"
    },
    {
      "question": "Which heading level creates the largest text by default in HTML?",
      "options": [
        "<h6>",
        "<h3>",
        "<h1>",
        "All headings are the same size by default"
      ],
      "correct": "<h1>"
    },
    {
      "question": "In CSS, which statement correctly describes 'inheritance'?",
      "options": [
        "All CSS properties are automatically passed from parent to child elements",
        "Only certain properties like font-size and color are inherited by child elements by default",
        "Inherited styles always override directly applied styles",
        "Only block-level elements can inherit styles"
      ],
      "correct": "Only certain properties like font-size and color are inherited by child elements by default"
    },
    {
      "question": "What is the difference between inline styles, internal styles, and external stylesheets in terms of maintainability?",
      "options": [
        "Inline styles are the most maintainable because they are closest to the HTML",
        "External stylesheets are most maintainable as styles are centralized and reusable across pages",
        "Internal styles are most maintainable because they avoid extra HTTP requests",
        "All three are equally maintainable"
      ],
      "correct": "External stylesheets are most maintainable as styles are centralized and reusable across pages"
    },
    {
      "question": "Given this CSS: body { font-size: 16px; } p { font-size: 1.5em; } span { font-size: 1.5em; } — if a <span> is inside a <p>, what is the computed font size of the span?",
      "options": [
        "24px",
        "36px",
        "16px",
        "32px"
      ],
      "correct": "36px"
    },
    {
      "question": "What unit should you use if you want an element's font-size to always be relative to the root element's font-size?",
      "options": [
        "em",
        "px",
        "rem",
        "%"
      ],
      "correct": "rem"
    },
    {
      "question": "A CSS rule states: div { width: 50%; }. What is this 50% relative to?",
      "options": [
        "The viewport width",
        "The div's own font-size",
        "The width of the div's containing (parent) block",
        "The width of the <body> element"
      ],
      "correct": "The width of the div's containing (parent) block"
    },
    {
      "question": "Which CSS selector targets only <p> elements that are direct children of a <div>?",
      "options": [
        "div p",
        "div + p",
        "div > p",
        "div ~ p"
      ],
      "correct": "div > p"
    },
    {
      "question": "What does the CSS adjacent sibling combinator (+) do in the rule: h2 + p { color: red; }?",
      "options": [
        "Styles all <p> elements that come after any <h2>",
        "Styles the first <p> element that immediately follows an <h2> at the same level",
        "Styles all siblings of <h2> including <p>",
        "Styles all <p> elements inside <h2>"
      ],
      "correct": "Styles the first <p> element that immediately follows an <h2> at the same level"
    },
    {
      "question": "Which CSS rule correctly groups selectors to apply the same style to h1, h2, and h3?",
      "options": [
        "h1 h2 h3 { color: blue; }",
        "h1 > h2 > h3 { color: blue; }",
        "h1, h2, h3 { color: blue; }",
        "h1 + h2 + h3 { color: blue; }"
      ],
      "correct": "h1, h2, h3 { color: blue; }"
    },
    {
      "question": "What is the CSS specificity value (inline, IDs, classes, elements) for the selector: #header .nav > li:hover?",
      "options": [
        "(0, 1, 2, 1)",
        "(0, 1, 1, 1)",
        "(0, 0, 2, 1)",
        "(0, 1, 0, 2)"
      ],
      "correct": "(0, 1, 2, 1)"
    },
    {
      "question": "If two CSS rules have the same specificity, which one takes precedence?",
      "options": [
        "The first rule declared in the stylesheet",
        "The rule defined in the external stylesheet",
        "The last rule declared in the stylesheet",
        "The rule with more properties"
      ],
      "correct": "The last rule declared in the stylesheet"
    },
    {
      "question": "What does !important do in CSS, and why should its use be minimized?",
      "options": [
        "It increases the selector's specificity by one point; it is fine to use frequently",
        "It overrides all other declarations regardless of specificity, making the cascade hard to manage and debug",
        "It only applies to inherited properties and has no effect on directly set properties",
        "It marks a property as required; the browser throws an error if the property is missing"
      ],
      "correct": "It overrides all other declarations regardless of specificity, making the cascade hard to manage and debug"
    },
    {
      "question": "In the CSS box model, what does the 'padding' property affect?",
      "options": [
        "The space outside the border, between the element and its neighbors",
        "The space between the content and the border of the element",
        "The thickness of the border",
        "The space between the element's text and the viewport edge"
      ],
      "correct": "The space between the content and the border of the element"
    },
    {
      "question": "With box-sizing: border-box applied, if a div has width: 300px, padding: 20px, and border: 5px, what is the actual width of the content area?",
      "options": [
        "300px",
        "250px",
        "270px",
        "350px"
      ],
      "correct": "250px"
    },
    {
      "question": "What CSS border shorthand correctly sets a 2px solid red border?",
      "options": [
        "border: 2px, solid, red;",
        "border: red 2px solid;",
        "border: 2px solid red;",
        "border-all: 2px solid red;"
      ],
      "correct": "border: 2px solid red;"
    },
    {
      "question": "Which CSS property controls whether a background image repeats, and what value prevents repetition entirely?",
      "options": [
        "background-position: center;",
        "background-repeat: no-repeat;",
        "background-attachment: fixed;",
        "background-size: cover;"
      ],
      "correct": "background-repeat: no-repeat;"
    },
    {
      "question": "What is the difference between background-size: cover and background-size: contain?",
      "options": [
        "cover scales the image to fit entirely within the element; contain scales it to fill the element completely",
        "cover scales the image to fill the element completely (may crop); contain scales it to fit entirely without cropping",
        "They are identical in behavior",
        "cover is for block elements; contain is for inline elements"
      ],
      "correct": "cover scales the image to fill the element completely (may crop); contain scales it to fit entirely without cropping"
    },
    {
      "question": "What happens to an element when you apply float: left to it?",
      "options": [
        "It is removed from the normal document flow and positioned to the left, allowing text/elements to wrap around it",
        "It is absolutely positioned at the left edge of the viewport",
        "It becomes an inline element aligned to the left",
        "It is fixed to the left side of the screen when scrolling"
      ],
      "correct": "It is removed from the normal document flow and positioned to the left, allowing text/elements to wrap around it"
    },
    {
      "question": "What does the CSS clear: both property do when applied to an element?",
      "options": [
        "Removes all styles from the element",
        "Prevents the element from being floated in any direction",
        "Ensures the element drops below any preceding floated elements on both sides",
        "Clears the element's padding and margin"
      ],
      "correct": "Ensures the element drops below any preceding floated elements on both sides"
    },
    {
      "question": "What is a 'clearfix' hack and why is it used?",
      "options": [
        "A CSS reset that removes browser default styles",
        "A technique to force a parent container to expand and contain its floated children",
        "A method to prevent CSS transitions from running",
        "A way to clear the browser cache with CSS"
      ],
      "correct": "A technique to force a parent container to expand and contain its floated children"
    },
    {
      "question": "What is the default value of the CSS position property?",
      "options": [
        "relative",
        "fixed",
        "static",
        "inherit"
      ],
      "correct": "static"
    },
    {
      "question": "What is the key difference between position: absolute and position: fixed?",
      "options": [
        "absolute is positioned relative to its nearest positioned ancestor; fixed is positioned relative to the viewport and does not scroll",
        "fixed is positioned relative to its parent; absolute is relative to the viewport",
        "absolute elements are removed from flow; fixed elements are not",
        "They behave identically in all cases"
      ],
      "correct": "absolute is positioned relative to its nearest positioned ancestor; fixed is positioned relative to the viewport and does not scroll"
    },
    {
      "question": "An element has position: absolute. What happens if none of its ancestor elements have a position other than static?",
      "options": [
        "The browser throws a CSS error",
        "The element is positioned relative to the <body> element",
        "The element is positioned relative to the initial containing block (typically the viewport)",
        "The element reverts to position: relative"
      ],
      "correct": "The element is positioned relative to the initial containing block (typically the viewport)"
    },
    {
      "question": "What does the z-index property control, and what is required for it to take effect?",
      "options": [
        "It controls element zoom level and always applies to any element",
        "It controls stacking order on the z-axis and requires the element to have a position value other than static",
        "It controls opacity layering and requires display: block",
        "It sets the rendering depth for 3D transforms and only works with perspective"
      ],
      "correct": "It controls stacking order on the z-axis and requires the element to have a position value other than static"
    },
    {
      "question": "What is the CSS display difference between a <div> and a <span> by default?",
      "options": [
        "<div> is inline; <span> is block",
        "<div> is block-level; <span> is inline",
        "Both are block-level by default",
        "Both are inline by default"
      ],
      "correct": "<div> is block-level; <span> is inline"
    },
    {
      "question": "What does display: inline-block allow you to do that display: inline does not?",
      "options": [
        "Apply width, height, and vertical margin/padding to the element while keeping it in the text flow",
        "Float the element to the left or right",
        "Nest block elements inside it",
        "Stack elements vertically"
      ],
      "correct": "Apply width, height, and vertical margin/padding to the element while keeping it in the text flow"
    },
    {
      "question": "Which CSS property and value hides an element but still occupies its space in the layout?",
      "options": [
        "display: none",
        "visibility: hidden",
        "opacity: 0",
        "Both B and C"
      ],
      "correct": "Both B and C"
    },
    {
      "question": "What is the correct CSS to style an anchor link that has already been visited?",
      "options": [
        "a:active { color: purple; }",
        "a:hover { color: purple; }",
        "a:visited { color: purple; }",
        "a:focus { color: purple; }"
      ],
      "correct": "a:visited { color: purple; }"
    },
    {
      "question": "What is the correct order for link pseudo-classes to avoid specificity conflicts? (mnemonic: LoVe HAte or LoVe-Fear-Hate)",
      "options": [
        ":active, :visited, :hover, :link",
        ":link, :hover, :visited, :active",
        ":link, :visited, :hover, :active",
        ":hover, :link, :visited, :active"
      ],
      "correct": ":link, :visited, :hover, :active"
    },
    {
      "question": "How do you style a form input to change its border color to blue when it receives focus?",
      "options": [
        "input:active { border-color: blue; }",
        "input:hover { border-color: blue; }",
        "input:focus { border-color: blue; }",
        "input:selected { border-color: blue; }"
      ],
      "correct": "input:focus { border-color: blue; }"
    },
    {
      "question": "What does the CSS rule input[type='text'] { ... } demonstrate?",
      "options": [
        "A class selector",
        "An attribute selector targeting inputs with a specific type value",
        "A pseudo-class selector",
        "An ID selector"
      ],
      "correct": "An attribute selector targeting inputs with a specific type value"
    },
    {
      "question": "What is the CSS descendant selector, and how does it differ from a child selector?",
      "options": [
        "A descendant selector (space) matches any nested level; a child selector (>) matches only direct children",
        "A descendant selector (>) matches only direct children; a child selector (space) matches any nested level",
        "They are identical but use different syntax",
        "A descendant selector only works on <div> elements"
      ],
      "correct": "A descendant selector (space) matches any nested level; a child selector (>) matches only direct children"
    },
    {
      "question": "Which CSS pseudo-element adds content before an element without modifying the HTML?",
      "options": [
        ":before",
        "::after",
        "::before",
        "Both ::before and :before (both syntaxes are valid)"
      ],
      "correct": "Both ::before and :before (both syntaxes are valid)"
    },
    {
      "question": "Given: .box::after { content: ''; display: block; clear: both; } — what pattern does this represent?",
      "options": [
        "A CSS animation reset",
        "A clearfix pattern using a pseudo-element to contain floats",
        "A box-shadow replacement technique",
        "A CSS tooltip implementation"
      ],
      "correct": "A clearfix pattern using a pseudo-element to contain floats"
    },
    {
      "question": "What is the CSS :nth-child() pseudo-class? Which selector targets every even-numbered list item?",
      "options": [
        "li:even { }",
        "li:nth-child(2) { }",
        "li:nth-child(even) { }",
        "li:every(2) { }"
      ],
      "correct": "li:nth-child(even) { }"
    },
    {
      "question": "What is the difference between :nth-child(n) and :nth-of-type(n)?",
      "options": [
        "They are functionally identical",
        ":nth-child(n) counts all sibling elements; :nth-of-type(n) counts only siblings of the same tag type",
        ":nth-of-type(n) counts all siblings; :nth-child(n) counts only matching tag types",
        ":nth-child(n) applies only to lists; :nth-of-type(n) applies to all elements"
      ],
      "correct": ":nth-child(n) counts all sibling elements; :nth-of-type(n) counts only siblings of the same tag type"
    },
    {
      "question": "What value of the CSS font-weight property renders text as bold?",
      "options": [
        "font-weight: heavy;",
        "font-weight: 600; (or higher, commonly 700)",
        "font-weight: 400;",
        "font-weight: strong;"
      ],
      "correct": "font-weight: 600; (or higher, commonly 700)"
    },
    {
      "question": "What does the CSS shorthand font: italic bold 16px/1.5 'Arial', sans-serif declare?",
      "options": [
        "font-style, font-weight, font-size, letter-spacing, and font-family",
        "font-style, font-weight, font-size, line-height, and font-family",
        "font-style, font-weight, font-size, word-spacing, and font-family",
        "Only font-size and font-family; other values are invalid in shorthand"
      ],
      "correct": "font-style, font-weight, font-size, line-height, and font-family"
    },
    {
      "question": "What is the purpose of a CSS reset stylesheet (like Normalize.css)?",
      "options": [
        "It removes all default browser stylesheets and starts from zero styling",
        "It normalizes browser inconsistencies in default styles while preserving useful defaults",
        "It is the same as a CSS reset; Normalize.css and CSS reset are interchangeable",
        "It automatically generates responsive breakpoints"
      ],
      "correct": "It normalizes browser inconsistencies in default styles while preserving useful defaults"
    },
    {
      "question": "How do you correctly import an external CSS file within another CSS file?",
      "options": [
        "<link href='other.css'>",
        "@import url('other.css');",
        "include('other.css');",
        "@require 'other.css';"
      ],
      "correct": "@import url('other.css');"
    },
    {
      "question": "Which CSS property controls the space between lines of text within a paragraph?",
      "options": [
        "letter-spacing",
        "word-spacing",
        "line-height",
        "text-spacing"
      ],
      "correct": "line-height"
    },
    {
      "question": "What does the CSS property overflow: hidden do to an element?",
      "options": [
        "Makes the element transparent",
        "Clips any content that extends beyond the element's bounds, hiding the overflow",
        "Adds a scrollbar automatically when content overflows",
        "Prevents child elements from being positioned outside the parent"
      ],
      "correct": "Clips any content that extends beyond the element's bounds, hiding the overflow"
    },
    {
      "question": "What CSS technique would you use to vertically and horizontally center a div of unknown dimensions inside its parent?",
      "options": [
        "margin: auto; on the child",
        "text-align: center; on the parent",
        "display: flex; justify-content: center; align-items: center; on the parent",
        "position: center; on the child"
      ],
      "correct": "display: flex; justify-content: center; align-items: center; on the parent"
    },
    {
      "question": "What will this CSS code produce? div { width: 100px; margin: 0 auto; }",
      "options": [
        "The div will be pinned to the top of the page",
        "The div will be horizontally centered within its block-level parent",
        "The div will have zero margin on all sides",
        "The div will be vertically centered within its parent"
      ],
      "correct": "The div will be horizontally centered within its block-level parent"
    },
    {
      "question": "In CSS, what is 'specificity' and how is it calculated?",
      "options": [
        "Specificity is the order of rules; later rules win",
        "Specificity is a weight system: inline styles > IDs > classes/attributes/pseudo-classes > elements/pseudo-elements",
        "Specificity is determined by the file size of the stylesheet",
        "Specificity applies only to inherited properties"
      ],
      "correct": "Specificity is a weight system: inline styles > IDs > classes/attributes/pseudo-classes > elements/pseudo-elements"
    },
    {
      "question": "Consider: .nav li a { color: blue; } and #main a { color: red; }. Both apply to an <a> inside an <li> inside .nav and #main. Which color wins?",
      "options": [
        "blue, because .nav li a has more selectors",
        "red, because the ID selector (#main) has higher specificity than a class selector",
        "blue, because class selectors always beat ID selectors",
        "The last declared rule wins regardless of specificity"
      ],
      "correct": "red, because the ID selector (#main) has higher specificity than a class selector"
    },
    {
      "question": "What is the HTML <meta charset='UTF-8'> declaration used for?",
      "options": [
        "It sets the language of the document",
        "It specifies the character encoding so the browser renders text correctly",
        "It is required for SEO and search engine ranking",
        "It links the HTML page to a CSS stylesheet"
      ],
      "correct": "It specifies the character encoding so the browser renders text correctly"
    },
    {
      "question": "What is the role of the <meta name='viewport' content='width=device-width, initial-scale=1'> tag?",
      "options": [
        "It enables GPU-accelerated rendering on mobile",
        "It tells the browser to match the page width to the device screen width at 1:1 scale, essential for responsive design",
        "It sets the default zoom level for desktop browsers",
        "It prevents users from zooming into the page"
      ],
      "correct": "It tells the browser to match the page width to the device screen width at 1:1 scale, essential for responsive design"
    },
    {
      "question": "Which HTML element goes inside <head> and does NOT directly render visible content?",
      "options": [
        "<header>",
        "<h1>",
        "<meta>",
        "<section>"
      ],
      "correct": "<meta>"
    },
    {
      "question": "What is the correct way to add a comment in HTML?",
      "options": [
        "// This is a comment",
        "/* This is a comment */",
        "<!-- This is a comment -->",
        "## This is a comment"
      ],
      "correct": "<!-- This is a comment -->"
    },
    {
      "question": "What is the correct CSS comment syntax?",
      "options": [
        "// This is a comment",
        "<!-- This is a comment -->",
        "/* This is a comment */",
        "# This is a comment"
      ],
      "correct": "/* This is a comment */"
    },
    {
      "question": "Which HTML5 input type provides a date picker in most modern browsers?",
      "options": [
        "<input type='calendar'>",
        "<input type='datepicker'>",
        "<input type='date'>",
        "<input type='datetime'>"
      ],
      "correct": "<input type='date'>"
    },
    {
      "question": "What is the use of the <datalist> element in HTML5 forms?",
      "options": [
        "It creates a multi-select dropdown list",
        "It provides a list of predefined options for autocomplete suggestions on an input",
        "It replaces the <select> element with a searchable list",
        "It is used to list data tables inside a form"
      ],
      "correct": "It provides a list of predefined options for autocomplete suggestions on an input"
    },
    {
      "question": "What is the default behavior of the CSS margin property on block-level elements when set to margin: 0 auto?",
      "options": [
        "It removes all margins and applies 'auto' as a fallback",
        "It centers the element horizontally by distributing available horizontal space equally on both sides",
        "It centers the element both horizontally and vertically",
        "It is invalid CSS and will be ignored by browsers"
      ],
      "correct": "It centers the element horizontally by distributing available horizontal space equally on both sides"
    },
    {
      "question": "What is 'margin collapsing' in CSS?",
      "options": [
        "When margins from two adjacent block elements combine into a single margin equal to the larger of the two",
        "When a margin is set to 0 and collapses to a negative value",
        "When margins are removed from floated elements",
        "When margin and padding conflict and the browser ignores the margin"
      ],
      "correct": "When margins from two adjacent block elements combine into a single margin equal to the larger of the two"
    },
    {
      "question": "Which CSS rule makes the header sticky so it stays at the top of the viewport when the user scrolls?",
      "options": [
        "header { position: fixed; top: 0; }",
        "header { position: sticky; top: 0; }",
        "header { float: top; }",
        "Both A and B achieve the same result"
      ],
      "correct": "header { position: sticky; top: 0; }"
    },
    {
      "question": "Which CSS property controls the stacking context and visual layering of overlapping elements?",
      "options": [
        "layer-order",
        "display-order",
        "z-index",
        "stack-level"
      ],
      "correct": "z-index"
    },
    {
      "question": "How do you use CSS to apply styles exclusively when the viewport width is 768px or less?",
      "options": [
        "@screen (max-width: 768px) { }",
        "@media screen and (max-width: 768px) { }",
        "@viewport (768px) { }",
        "@breakpoint max-768 { }"
      ],
      "correct": "@media screen and (max-width: 768px) { }"
    },
    {
      "question": "What does the HTML attribute data-* allow developers to do?",
      "options": [
        "Store data in an external database linked to the HTML element",
        "Embed custom private data attributes in HTML elements for use by scripts",
        "Declare the data type of an input field",
        "Link datasets to table elements"
      ],
      "correct": "Embed custom private data attributes in HTML elements for use by scripts"
    },
    {
      "question": "What is the CSS :not() pseudo-class used for? Provide an example.",
      "options": [
        "It targets elements with a specific property: div:not(color) { }",
        "It selects elements that do NOT match the specified selector: li:not(.active) { } selects all li without class 'active'",
        "It negates all styles applied to an element",
        "It is used to exclude elements from inheritance"
      ],
      "correct": "It selects elements that do NOT match the specified selector: li:not(.active) { } selects all li without class 'active'"
    },
    {
      "question": "What does the CSS property white-space: nowrap do?",
      "options": [
        "Collapses multiple white spaces into one",
        "Prevents text from wrapping to the next line",
        "Adds white space around an element",
        "Applies word-spacing of zero"
      ],
      "correct": "Prevents text from wrapping to the next line"
    },
    {
      "question": "What is the correct HTML to make an image a hyperlink?",
      "options": [
        "<img src='pic.jpg' href='page.html'>",
        "<a href='page.html'><img src='pic.jpg' alt='desc'></a>",
        "<link href='page.html'><img src='pic.jpg'></link>",
        "<img src='pic.jpg' link='page.html'>"
      ],
      "correct": "<a href='page.html'><img src='pic.jpg' alt='desc'></a>"
    },
    {
      "question": "Which CSS property is used to change the style of list item markers (bullets/numbers)?",
      "options": [
        "list-decoration",
        "bullet-style",
        "list-style-type",
        "marker-type"
      ],
      "correct": "list-style-type"
    },
    {
      "question": "Which CSS value for list-style-type would use uppercase Roman numerals?",
      "options": [
        "upper-roman",
        "roman-upper",
        "type-upper-roman",
        "roman"
      ],
      "correct": "upper-roman"
    },
    {
      "question": "What is wrong with this CSS code: #myDiv { colour: red; font-size: 14; }?",
      "options": [
        "The selector syntax is incorrect",
        "'colour' is not a valid CSS property (should be 'color'), and font-size needs a unit (e.g., 14px)",
        "ID selectors cannot have more than one property",
        "The semicolon after the last property is incorrect"
      ],
      "correct": "'colour' is not a valid CSS property (should be 'color'), and font-size needs a unit (e.g., 14px)"
    },
    {
      "question": "In CSS, how do you target an element with BOTH class 'active' and class 'highlight'?",
      "options": [
        ".active, .highlight { }",
        ".active .highlight { }",
        ".active.highlight { }",
        ".active + .highlight { }"
      ],
      "correct": ".active.highlight { }"
    },
    {
      "question": "What is the output of this CSS rule applied to a paragraph: p { text-transform: capitalize; } with content 'hello world'?",
      "options": [
        "HELLO WORLD",
        "hello world (no change)",
        "Hello World",
        "Hello world"
      ],
      "correct": "Hello World"
    },
    {
      "question": "Which CSS property would you use to prevent a table's borders from doubling up between adjacent cells?",
      "options": [
        "border-collapse: collapse;",
        "border-spacing: 0;",
        "border-style: single;",
        "cell-border: merge;"
      ],
      "correct": "border-collapse: collapse;"
    },
    {
      "question": "What is the purpose of the <thead>, <tbody>, and <tfoot> elements in HTML tables?",
      "options": [
        "They are decorative; they don't affect table structure or accessibility",
        "They semantically group table rows for better accessibility, styling control, and browser rendering",
        "They are required for every HTML table or the table will not render",
        "They replace <tr> and <td> in modern HTML5"
      ],
      "correct": "They semantically group table rows for better accessibility, styling control, and browser rendering"
    },
    {
      "question": "What is the difference between the HTML attributes 'id' and 'class'?",
      "options": [
        "Both can be applied to multiple elements; the difference is only stylistic",
        "An id must be unique per page; a class can be applied to multiple elements",
        "A class must be unique per page; an id can be applied to multiple elements",
        "id is for CSS only; class is for JavaScript only"
      ],
      "correct": "An id must be unique per page; a class can be applied to multiple elements"
    },
    {
      "question": "What does the rel='noopener noreferrer' attribute do when used with target='_blank' on a link?",
      "options": [
        "It prevents the opened page from loading external resources",
        "It prevents the new tab from accessing the original page via window.opener and hides the referrer header, improving security",
        "It forces the link to open in an iframe",
        "It blocks the browser's back button for the new tab"
      ],
      "correct": "It prevents the new tab from accessing the original page via window.opener and hides the referrer header, improving security"
    },
    {
      "question": "Which HTML element is used to embed a scalable vector graphic inline in HTML?",
      "options": [
        "<vector>",
        "<canvas>",
        "<svg>",
        "<graphic>"
      ],
      "correct": "<svg>"
    },
    {
      "question": "What is the CSS object-fit property used for?",
      "options": [
        "It controls how a replaced element (like <img> or <video>) fits within its container box",
        "It sets how CSS objects inherit properties",
        "It defines the stacking order of overlapping elements",
        "It applies a 3D transform to elements"
      ],
      "correct": "It controls how a replaced element (like <img> or <video>) fits within its container box"
    },
    {
      "question": "What does the following code do: input:checked + label { font-weight: bold; }?",
      "options": [
        "Makes the label bold when the input receives focus",
        "Makes the label bold that immediately follows a checked input (works with checkboxes/radio buttons)",
        "Targets all labels that are siblings of any input",
        "It is invalid CSS because input and label cannot be combined"
      ],
      "correct": "Makes the label bold that immediately follows a checked input (works with checkboxes/radio buttons)"
    },
    {
      "question": "What CSS property controls the rendering direction of text (e.g., left-to-right or right-to-left)?",
      "options": [
        "text-align",
        "writing-mode",
        "direction",
        "flow"
      ],
      "correct": "direction"
    },
    {
      "question": "Which of the following correctly applies multiple CSS classes to a single HTML element?",
      "options": [
        "<div class='box' class='red'>",
        "<div class='box, red'>",
        "<div class='box red'>",
        "<div classes='box red'>"
      ],
      "correct": "<div class='box red'>"
    },
    {
      "question": "What will the following CSS do: a { text-decoration: none; } a:hover { text-decoration: underline; }?",
      "options": [
        "All links will always be underlined",
        "Links will show no underline by default and show an underline only when hovered",
        "Links will have an underline that disappears on hover",
        "No underline will ever show because text-decoration: none overrides hover"
      ],
      "correct": "Links will show no underline by default and show an underline only when hover"
    },
    {
      "question": "What is the HTML5 <figure> element typically paired with, and what is its purpose?",
      "options": [
        "<img>; to add a border around images",
        "<figcaption>; to associate a caption with self-contained content like images, charts, or code snippets",
        "<caption>; to provide a title for a table",
        "<footer>; to add a footnote to a section"
      ],
      "correct": "<figcaption>; to associate a caption with self-contained content like images, charts, or code snippets"
    },
    {
      "question": "What is the CSS word-break: break-all property used for?",
      "options": [
        "It splits words into separate letters",
        "It forces line breaks between words only",
        "It allows long words or strings to be broken and wrapped at any character to prevent overflow",
        "It removes all word spacing"
      ],
      "correct": "It allows long words or strings to be broken and wrapped at any character to prevent overflow"
    },
    {
      "question": "Which CSS property would you use to add space between the content of a table cell and its border?",
      "options": [
        "cell-padding",
        "padding",
        "border-spacing",
        "margin"
      ],
      "correct": "padding"
    },
    {
      "question": "In a CSS hero section, what combination of properties would make a full-viewport-height section with a centered background image that always covers the section?",
      "options": [
        "height: 100%; background-size: auto;",
        "height: 100vh; background-size: cover; background-position: center;",
        "min-height: 500px; background-repeat: repeat;",
        "height: 100vw; background-size: contain;"
      ],
      "correct": "height: 100vh; background-size: cover; background-position: center;"
    },
    {
      "question": "What is the correct way to link a favicon (browser tab icon) in HTML?",
      "options": [
        "<meta name='favicon' content='favicon.ico'>",
        "<link rel='icon' href='favicon.ico' type='image/x-icon'>",
        "<img src='favicon.ico' id='favicon'>",
        "<link rel='favicon' src='favicon.ico'>"
      ],
      "correct": "<link rel='icon' href='favicon.ico' type='image/x-icon'>"
    },
    {
      "question": "What is the purpose of the HTML <base> element?",
      "options": [
        "It defines the base font size for all text on the page",
        "It specifies the base URL for all relative URLs in the document and optionally a default target",
        "It sets the base background color of the page",
        "It is the root container element of all HTML documents"
      ],
      "correct": "It specifies the base URL for all relative URLs in the document and optionally a default target"
    },
    {
      "question": "What does the CSS property cursor: pointer do when applied to a <div>?",
      "options": [
        "Makes the div respond to click events in JavaScript",
        "Changes the mouse cursor to a hand/pointer when hovering over the div, indicating it is clickable",
        "Makes the div draggable",
        "Enables touch events on mobile devices"
      ],
      "correct": "Changes the mouse cursor to a hand/pointer when hovering over the div, indicating it is clickable"
    },
    {
      "question": "What is the difference between the HTML <header> element and the <head> element?",
      "options": [
        "They are synonymous and can be used in place of each other",
        "<head> contains metadata not displayed on the page; <header> is a visible semantic section for introductory content",
        "<header> contains metadata; <head> is a visible content section",
        "<head> appears in the <body>; <header> appears outside the <body>"
      ],
      "correct": "<head> contains metadata not displayed on the page; <header> is a visible semantic section for introductory content"
    },
    {
      "question": "Which of the following is a valid way to use an ID selector in CSS?",
      "options": [
        ".myID { color: blue; }",
        "#myID { color: blue; }",
        "id.myID { color: blue; }",
        "@myID { color: blue; }"
      ],
      "correct": "#myID { color: blue; }"
    },
    {
      "question": "What does the HTML attribute 'tabindex' control?",
      "options": [
        "The number of tabs displayed in a browser window",
        "The order in which elements receive keyboard focus when the Tab key is pressed",
        "The indentation level of the element",
        "The z-index stacking order of overlapping elements"
      ],
      "correct": "The order in which elements receive keyboard focus when the Tab key is pressed"
    },
    {
      "question": "What will happen in this HTML: <p>Line 1<br>Line 2</p>?",
      "options": [
        "A new paragraph will begin after 'Line 1'",
        "A line break will be inserted inside the paragraph, placing 'Line 2' on the next line",
        "The <br> will be treated as invisible and both lines appear on the same line",
        "The browser will render an error symbol"
      ],
      "correct": "A line break will be inserted inside the paragraph, placing 'Line 2' on the next line"
    },
    {
      "question": "What is the output of this HTML: <p>Price: &lt;b&gt;100&lt;/b&gt;</p>?",
      "options": [
        "Price: 100 (with 100 in bold)",
        "Price: <b>100</b> (rendered as literal text, not bold)",
        "An HTML error occurs",
        "Price: b100b"
      ],
      "correct": "Price: <b>100</b> (rendered as literal text, not bold)"
    },
    {
      "question": "Which CSS property controls the opacity of an element, and what is the range of valid values?",
      "options": [
        "transparency: 0 to 100",
        "opacity: 0 to 1, where 0 is fully transparent and 1 is fully opaque",
        "alpha: 0 to 255",
        "opacity: 0% to 100%"
      ],
      "correct": "opacity: 0 to 1, where 0 is fully transparent and 1 is fully opaque"
    },
    {
      "question": "What is a CSS 'stacking context' and what creates one?",
      "options": [
        "A named CSS layer created with @layer that controls cascade order",
        "A three-dimensional rendering context created whenever an element has position: static",
        "A self-contained layering environment created by certain CSS properties (like position + z-index, opacity < 1, transform, filter), within which z-index values are isolated",
        "An ordering system that is only created by the root HTML element"
      ],
      "correct": "A self-contained layering environment created by certain CSS properties (like position + z-index, opacity < 1, transform, filter), within which z-index values are isolated"
    },
    {
      "question": "A <nav> element is placed inside a <footer>. Is this valid HTML5?",
      "options": [
        "No, <nav> can only appear once per page inside <header>",
        "Yes, <nav> can be used inside <footer> for secondary navigation such as site links",
        "No, <footer> cannot contain block-level elements",
        "Yes, but only if the <nav> contains at least 3 links"
      ],
      "correct": "Yes, <nav> can be used inside <footer> for secondary navigation such as site links"
    },
    {
      "question": "What is a CSS 'box shadow' and which property applies it? Give an example.",
      "options": [
        "shadow-box: 2px 2px 5px black; — adds a drop shadow",
        "box-shadow: 2px 2px 5px black; — offsets a shadow horizontally, vertically, with blur and color",
        "drop-shadow: 2px 2px 5px black; — applies a filter-based shadow",
        "element-shadow: offset-x offset-y blur color; — applies to block elements only"
      ],
      "correct": "box-shadow: 2px 2px 5px black; — offsets a shadow horizontally, vertically, with blur and color"
    },
    {
      "question": "In HTML forms, what is the difference between GET and POST methods?",
      "options": [
        "GET appends data to the URL (visible, limited length); POST sends data in the request body (not visible in URL, no practical size limit)",
        "POST appends data to the URL; GET sends data in the request body",
        "GET is for file uploads; POST is for text inputs",
        "GET is more secure than POST because data is encrypted"
      ],
      "correct": "GET appends data to the URL (visible, limited length); POST sends data in the request body (not visible in URL, no practical size limit)"
    },
    {
      "question": "What does the CSS universal selector (*) do?",
      "options": [
        "It selects only the root element of the document",
        "It selects every element on the page",
        "It selects all class attributes across the page",
        "It is a wildcard that only applies inside a specific selector"
      ],
      "correct": "It selects every element on the page"
    },
    {
      "question": "What is wrong with this HTML form: <form><input type='text' name='user'><input type='submit'></form> — from an accessibility standpoint?",
      "options": [
        "The form is missing an action attribute",
        "The text input is missing a <label> element, making it unclear to screen reader users what the field is for",
        "The submit button must have a name attribute",
        "The form method should be explicitly declared"
      ],
      "correct": "The text input is missing a <label> element, making it unclear to screen reader users what the field is for"
    },
    {
      "question": "Which HTML5 element is used to represent self-contained content that can be independently reused?",
      "options": [
        "<section>",
        "<article>",
        "<div>",
        "<aside>"
      ],
      "correct": "<article>"
    },
    {
      "question": "Which element is used for marking navigation links in HTML5?",
      "options": [
        "<menu>",
        "<nav>",
        "<aside>",
        "<header>"
      ],
      "correct": "<nav>"
    },
    {
      "question": "Which of the following is correct about the difference between <section> and <div>?",
      "options": [
        "Both are semantic",
        "<section> is semantic; <div> is non-semantic",
        "<div> is semantic; <section> is non-semantic",
        "Both are non-semantic"
      ],
      "correct": "<section> is semantic; <div> is non-semantic"
    },
    {
      "question": "Which is NOT a valid HTML5 element?",
      "options": [
        "<main>",
        "<footer>",
        "<sidebar>",
        "<header>"
      ],
      "correct": "<sidebar>"
    },
    {
      "question": "Which CSS3 feature allows you to create rounded corners?",
      "options": [
        "border-style",
        "border-radius",
        "corner-radius",
        "round-corner"
      ],
      "correct": "border-radius"
    },
    {
      "question": "Which of the following creates a linear gradient background?",
      "options": [
        "linear-gradient(red, blue)",
        "background-gradient(red, blue)",
        "gradient(linear, red, blue)",
        "bg-linear(red, blue)"
      ],
      "correct": "linear-gradient(red, blue)"
    },
    {
      "question": "Which CSS3 property is used for transitions?",
      "options": [
        "motion",
        "transition",
        "animation",
        "effect"
      ],
      "correct": "transition"
    },
    {
      "question": "What will this code do: p::first-line { font-weight: bold; }?",
      "options": [
        "Makes entire paragraph bold",
        "Makes first sentence bold",
        "Makes first line bold",
        "Makes first word bold"
      ],
      "correct": "Makes first line bold"
    },
    {
      "question": "Which CSS3 layout module allows flexible box-based design?",
      "options": [
        "CSS Grid",
        "Flexbox",
        "Float Layout",
        "Box Model"
      ],
      "correct": "Flexbox"
    },
    {
      "question": "What does this rule do: div { display: grid; grid-template-columns: 1fr 2fr; }?",
      "options": [
        "Creates 2 equal columns",
        "Creates 2 columns, 1:2 ratio",
        "Creates 3 columns",
        "Invalid CSS3 rule"
      ],
      "correct": "Creates 2 columns, 1:2 ratio"
    },
    {
      "question": "Which CSS3 property is used to apply a shadow to text?",
      "options": [
        "text-decoration",
        "text-shadow",
        "font-shadow",
        "box-shadow"
      ],
      "correct": "text-shadow"
    },
    {
      "question": "What does the following CSS code achieve: div:hover { transform: rotate(15deg); }?",
      "options": [
        "Rotates the div permanently",
        "Rotates the div when hovered",
        "Rotates the background only",
        "No effect"
      ],
      "correct": "Rotates the div when hovered"
    },
    {
      "question": "The '<picture>' element is used primarily for:",
      "options": [
        "Embedding YouTube videos",
        "Providing responsive images with multiple sources",
        "Creating image maps with clickable areas",
        "Defining a container for SVG graphics"
      ],
      "correct": "Providing responsive images with multiple sources"
    },
    {
      "question": "For the code '<label for='email-address'>Email:</label><input type='email' id='email-address' name='email'>', which attribute must be unique on the page?",
      "options": [
        "The 'for' attribute in the '<label>' tag",
        "The 'type' attribute in the '<input>' tag",
        "The 'id' attribute in the '<input>' tag",
        "The 'name' attribute in the '<input>' tag"
      ],
      "correct": "The 'id' attribute in the '<input>' tag"
    },
    {
      "question": "What is the key semantic purpose of the '<article>' element compared to '<section>'?",
      "options": [
        "'<article>' is for standalone, distributable content, while '<section>' is for thematic grouping.",
        "'<article>' must always be nested inside a '<section>'.",
        "'<section>' is for standalone content, while '<article>' is for grouping.",
        "They are semantically identical and can be used interchangeably."
      ],
      "correct": "'<article>' is for standalone, distributable content, while '<section>' is for thematic grouping."
    },
    {
      "question": "Which input type would be most appropriate for selecting a value from a range of 1 to 100?",
      "options": [
        "<input type='number' min='1' max='100'>",
        "<input type='range' min='1' max='100'>",
        "Both A and B are equally appropriate.",
        "<input type='slider'>"
      ],
      "correct": "Both A and B are equally appropriate."
    },
    {
      "question": "To pre-select an '<option>' in a dropdown menu when the page loads, you use the attribute:",
      "options": [
        "selected='selected'",
        "checked='checked'",
        "default='true'",
        "value='selected'"
      ],
      "correct": "selected='selected'"
    },
    {
      "question": "Which tag is NOT a valid HTML5 semantic tag?",
      "options": [
        "<nav>",
        "<header>",
        "<frame>",
        "<aside>"
      ],
      "correct": "<frame>"
    },
    {
      "question": "The 'async' attribute in a '<script>' tag means:",
      "options": [
        "The script will be executed synchronously in the order it appears.",
        "The script will be downloaded asynchronously and executed immediately, pausing the parser.",
        "The script will be executed after the 'DOMContentLoaded' event.",
        "The script will only run if the user interacts with the page."
      ],
      "correct": "The script will be downloaded asynchronously and executed immediately, pausing the parser."
    },
    {
      "question": "To create a required text input field that must be filled out, you use:",
      "options": [
        "<input type='text' necessary='true'>",
        "<input type='text' validate='required'>",
        "<input type='text' required>",
        "<input type='text' mustfill='yes'>"
      ],
      "correct": "<input type='text' required>"
    },
    {
      "question": "The 'sandbox' attribute in an '<iframe>' is used to:",
      "options": [
        "Improve the loading performance of the iframe.",
        "Create a restricted environment for the content, enhancing security.",
        "Allow the iframe content to access the parent page's DOM.",
        "Enable seamless rendering of the iframe border."
      ],
      "correct": "Create a restricted environment for the content, enhancing security."
    },
    {
      "question": "Which code snippet correctly links a document-level CSS style sheet?",
      "options": [
        "<link src='styles.css' rel='stylesheet'>",
        "<style href='styles.css'></style>",
        "<a rel='stylesheet' href='styles.css'>Style</a>",
        "<link href='styles.css' rel='stylesheet'>"
      ],
      "correct": "<link href='styles.css' rel='stylesheet'>"
    },
    {
      "question": "Which selector has the highest specificity?",
      "options": [
        "#nav .list li a:hover",
        "html body header h1",
        "div > header > h1.title",
        "a:hover"
      ],
      "correct": "#nav .list li a:hover"
    },
    {
      "question": "Which code will create a 20px blur effect and move a div 30px to the right?",
      "options": [
        "filter: blur(20px) translateX(30px);",
        "effect: blur(20px); transform: translateX(30px);",
        "transform: blur(20px) translateX(30px);",
        "filter: blur(20px); transform: translateX(30px);"
      ],
      "correct": "filter: blur(20px); transform: translateX(30px);"
    },
    {
      "question": "To style every '<p>' element that is the first child of its parent, you would use:",
      "options": [
        "p:first-of-type",
        "p:first-child",
        "p:nth-child(1)",
        "All of the above"
      ],
      "correct": "All of the above"
    }
  ],
  "java": [
    {
      "question": "Which of the following best describes the principle of Encapsulation in Java?",
      "options": [
        "A class can extend multiple parent classes",
        "Binding data (fields) and methods together while restricting direct access to internal state via access modifiers",
        "A subclass can override methods defined in its parent class",
        "Objects of different classes can be treated as the same type"
      ],
      "correct": "Binding data (fields) and methods together while restricting direct access to internal state via access modifiers"
    },
    {
      "question": "What is the output of the following code?\npublic class Test {\n    static int x = 10;\n    static { x += 5; }\n    public static void main(String[] args) {\n        System.out.println(x);\n        x += 3;\n    }\n    static { x *= 2; }\n}",
      "options": [
        "20",
        "30",
        "28",
        "15"
      ],
      "correct": "30"
    },
    {
      "question": "Which statement is TRUE about static members in Java?",
      "options": [
        "Static methods can access instance variables directly",
        "Static blocks execute every time an object is created",
        "Static members belong to the class and are shared across all instances",
        "A static method can be overridden in a subclass"
      ],
      "correct": "Static members belong to the class and are shared across all instances"
    },
    {
      "question": "What is the output of the following code?\npublic class Order {\n    int id;\n    { id = 5; System.out.print(\"IIB \"); }\n    Order() { System.out.print(\"CON \"); }\n    public static void main(String[] args) {\n        new Order();\n        new Order();\n    }\n}",
      "options": [
        "CON CON",
        "IIB CON IIB CON",
        "IIB IIB CON CON",
        "CON IIB CON IIB"
      ],
      "correct": "IIB CON IIB CON"
    },
    {
      "question": "What is the result of this expression in Java?\nint result = 010 + 0x10 + 10;",
      "options": [
        "30",
        "36",
        "34",
        "Compilation error"
      ],
      "correct": "34"
    },
    {
      "question": "Which primitive data type can store the value 200_000_000_000L?",
      "options": [
        "int",
        "long",
        "double",
        "short"
      ],
      "correct": "long"
    },
    {
      "question": "What happens during auto-widening (promotion) in the following code?\nbyte b = 10;\nshort s = 20;\nint result = b + s;",
      "options": [
        "Compilation error: mixed types cannot be added",
        "b and s are automatically promoted to int before addition",
        "result is of type short",
        "Only b is promoted; s remains short"
      ],
      "correct": "b and s are automatically promoted to int before addition"
    },
    {
      "question": "What is the output of the following?\nInteger a = 127;\nInteger b = 127;\nInteger c = 128;\nInteger d = 128;\nSystem.out.println((a == b) + \" \" + (c == d));",
      "options": [
        "true true",
        "false false",
        "true false",
        "false true"
      ],
      "correct": "true false"
    },
    {
      "question": "What is Auto-boxing in Java?",
      "options": [
        "Converting a larger primitive type to a smaller one",
        "Automatic conversion of a primitive type to its corresponding Wrapper class object",
        "Casting one object type to another",
        "Packing multiple values into an array automatically"
      ],
      "correct": "Automatic conversion of a primitive type to its corresponding Wrapper class object"
    },
    {
      "question": "What is the output of the following code?\nint x = 5;\nSystem.out.println(x++ + \" \" + ++x);",
      "options": [
        "5 7",
        "6 7",
        "5 6",
        "6 6"
      ],
      "correct": "5 7"
    },
    {
      "question": "Which of the following is the result of 5 >>> 1 in Java (unsigned right shift)?",
      "options": [
        "2",
        "3",
        "10",
        "-3"
      ],
      "correct": "2"
    },
    {
      "question": "What is the output of this code?\nint i = 0;\nfor (; i < 3; i++) {\n    if (i == 1) continue;\n    System.out.print(i + \" \");\n}",
      "options": [
        "0 1 2",
        "0 2",
        "1 2",
        "0 1"
      ],
      "correct": "0 2"
    },
    {
      "question": "What is the output of the labeled break in the following code?\nouter: for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 1) break outer;\n        System.out.print(i + \"\" + j + \" \");\n    }\n}",
      "options": [
        "00 01 10 11 20 21",
        "00",
        "00 10 20",
        "00 01"
      ],
      "correct": "00"
    },
    {
      "question": "Which access modifier allows access within the same class only?",
      "options": [
        "protected",
        "default (no modifier)",
        "private",
        "package-private"
      ],
      "correct": "private"
    },
    {
      "question": "A class in package com.app has a method with protected access. Which of the following CAN access it?",
      "options": [
        "Any class in any package",
        "Only classes within com.app",
        "Classes within com.app AND subclasses in other packages",
        "Only the class itself and its inner classes"
      ],
      "correct": "Classes within com.app AND subclasses in other packages"
    },
    {
      "question": "What is the purpose of the 'import' statement in Java?",
      "options": [
        "It copies the source code of the imported class into the current file",
        "It tells the compiler where to find the class files referenced by simple name",
        "It loads the class into JVM memory at compile time",
        "It is mandatory; without it, classes from other packages cannot be used at all"
      ],
      "correct": "It tells the compiler where to find the class files referenced by simple name"
    },
    {
      "question": "What is the output of the following inheritance example?\nclass A {\n    String name() { return \"A\"; }\n}\nclass B extends A {\n    String name() { return \"B\"; }\n}\nclass C extends B {}\npublic class Test {\n    public static void main(String[] args) {\n        A obj = new C();\n        System.out.println(obj.name());\n    }\n}",
      "options": [
        "A",
        "B",
        "C",
        "Compilation error"
      ],
      "correct": "B"
    },
    {
      "question": "Which keyword prevents a method from being overridden in Java?",
      "options": [
        "static",
        "abstract",
        "final",
        "sealed"
      ],
      "correct": "final"
    },
    {
      "question": "What is the difference between method overloading and method overriding?",
      "options": [
        "Overloading is resolved at runtime; overriding is resolved at compile time",
        "Overloading allows same method name with different parameters in the same class (compile-time); overriding redefines a parent method in a subclass (runtime)",
        "Overloading requires the same return type; overriding allows different return types",
        "They are the same concept called by different names"
      ],
      "correct": "Overloading allows same method name with different parameters in the same class (compile-time); overriding redefines a parent method in a subclass (runtime)"
    },
    {
      "question": "What is the output of the following code?\nclass Animal {\n    void speak() { System.out.println(\"Animal\"); }\n}\nclass Dog extends Animal {\n    void speak() { System.out.println(\"Dog\"); }\n    void fetch() { System.out.println(\"Fetch\"); }\n}\npublic class Test {\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        a.speak();\n        a.fetch();\n    }\n}",
      "options": [
        "Animal\\nFetch",
        "Dog\\nFetch",
        "Dog\\nCompilation error",
        "Compilation error: a.fetch() is invalid"
      ],
      "correct": "Compilation error: a.fetch() is invalid"
    },
    {
      "question": "What is the key difference between an abstract class and an interface in Java 8+?",
      "options": [
        "Abstract classes can have constructors; interfaces cannot have constructors and can have default/static methods",
        "Interfaces support multiple inheritance of type; abstract classes can only be extended once, and both can have concrete methods",
        "Abstract classes cannot have any concrete methods",
        "Interfaces require all methods to be public and abstract"
      ],
      "correct": "Interfaces support multiple inheritance of type; abstract classes can only be extended once, and both can have concrete methods"
    },
    {
      "question": "Which of the following will cause a compilation error?\npublic abstract class Shape {\n    abstract double area();\n    void describe() { System.out.println(\"I am a shape\"); }\n}",
      "options": [
        "An abstract class having a concrete method",
        "Instantiating Shape directly: Shape s = new Shape();",
        "A concrete subclass that implements area()",
        "Using Shape as a reference type"
      ],
      "correct": "Instantiating Shape directly: Shape s = new Shape();"
    },
    {
      "question": "What is runtime polymorphism in Java and how is it achieved?",
      "options": [
        "It is achieved by method overloading and resolved at compile time",
        "It is achieved by method overriding and dynamic dispatch — the JVM decides at runtime which overridden method to call based on the actual object type",
        "It is achieved by casting objects between types explicitly",
        "It is achieved using generics and type parameters"
      ],
      "correct": "It is achieved by method overriding and dynamic dispatch — the JVM decides at runtime which overridden method to call based on the actual object type"
    },
    {
      "question": "What is the output of this code?\ntry {\n    int[] arr = new int[5];\n    arr[10] = 1;\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.print(\"Caught \");\n} finally {\n    System.out.print(\"Finally\");\n}",
      "options": [
        "Caught",
        "Finally",
        "Caught Finally",
        "Runtime error with no output"
      ],
      "correct": "Caught Finally"
    },
    {
      "question": "Which of the following statements about checked vs unchecked exceptions is TRUE?",
      "options": [
        "Unchecked exceptions extend Exception directly; checked exceptions extend RuntimeException",
        "Checked exceptions must be declared or handled at compile time; unchecked exceptions (RuntimeException subclasses) do not need to be",
        "Checked exceptions are only thrown by the JVM; unchecked exceptions are thrown by the programmer",
        "Both checked and unchecked exceptions are caught the same way"
      ],
      "correct": "Checked exceptions must be declared or handled at compile time; unchecked exceptions (RuntimeException subclasses) do not need to be"
    },
    {
      "question": "What is the output of the following?\npublic class Test {\n    public static void main(String[] args) {\n        try {\n            return;\n        } finally {\n            System.out.println(\"Finally\");\n        }\n    }\n}",
      "options": [
        "No output",
        "Finally",
        "Compilation error",
        "Runtime error"
      ],
      "correct": "Finally"
    },
    {
      "question": "What does the 'assert' keyword do in Java, and how must it be enabled?",
      "options": [
        "It always throws AssertionError when a condition is false; no special flag needed",
        "It is a debugging tool that throws AssertionError if a boolean condition is false; must be enabled with -ea JVM flag",
        "It validates method parameters and throws IllegalArgumentException",
        "It is equivalent to a runtime check using if/throw"
      ],
      "correct": "It is a debugging tool that throws AssertionError if a boolean condition is false; must be enabled with -ea JVM flag"
    },
    {
      "question": "In Java multithreading, what is a race condition?",
      "options": [
        "A condition where two threads execute in a predictable alternating order",
        "A situation where the outcome depends on the non-deterministic ordering of thread execution accessing shared mutable state",
        "A deadlock where two threads wait for each other indefinitely",
        "A situation where one thread runs faster than another"
      ],
      "correct": "A situation where the outcome depends on the non-deterministic ordering of thread execution accessing shared mutable state"
    },
    {
      "question": "What is the difference between synchronized method and synchronized block in Java?",
      "options": [
        "synchronized method locks the class object; synchronized block locks the instance",
        "synchronized method locks on 'this' (or the class for static methods); synchronized block allows locking on any specified object, enabling finer-grained control",
        "synchronized blocks are always more performant and there is no functional difference",
        "synchronized method can only be used in single-threaded programs"
      ],
      "correct": "synchronized method locks on 'this' (or the class for static methods); synchronized block allows locking on any specified object, enabling finer-grained control"
    },
    {
      "question": "What is the output of the following?\npublic class Counter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public int getCount() { return count; }\n}\nGiven two threads each call increment() 1000 times, what is the likely final value of count?",
      "options": [
        "Less than 2000 due to race conditions",
        "Exactly 2000 because synchronized ensures atomicity",
        "More than 2000 due to thread scheduling overhead",
        "0 because threads reset the counter"
      ],
      "correct": "Exactly 2000 because synchronized ensures atomicity"
    },
    {
      "question": "Which Executor Framework class provides a thread pool that reuses a fixed number of threads?",
      "options": [
        "Executors.newCachedThreadPool()",
        "Executors.newSingleThreadExecutor()",
        "Executors.newFixedThreadPool(n)",
        "Executors.newScheduledThreadPool(n)"
      ],
      "correct": "Executors.newFixedThreadPool(n)"
    },
    {
      "question": "What is the difference between Runnable and Callable in the Executor Framework?",
      "options": [
        "Runnable can throw checked exceptions; Callable cannot",
        "Callable returns a result (Future) and can throw checked exceptions; Runnable returns void and cannot throw checked exceptions",
        "Runnable is used with thread pools; Callable only works with single threads",
        "They are functionally identical; Callable is just a newer version of Runnable"
      ],
      "correct": "Callable returns a result (Future) and can throw checked exceptions; Runnable returns void and cannot throw checked exceptions"
    },
    {
      "question": "Which of the following correctly describes the Java Garbage Collector?",
      "options": [
        "The programmer triggers GC by calling System.gc() and it runs immediately",
        "GC automatically reclaims memory occupied by objects with no live strong references; System.gc() is only a hint",
        "GC runs at a fixed interval set in the JVM configuration",
        "GC only runs when the JVM throws an OutOfMemoryError"
      ],
      "correct": "GC automatically reclaims memory occupied by objects with no live strong references; System.gc() is only a hint"
    },
    {
      "question": "What is a SoftReference in Java and when is it collected?",
      "options": [
        "It is collected immediately after no strong reference exists",
        "It is never collected unless the program explicitly calls clear()",
        "It is collected only when the JVM needs memory (low memory situation), making it suitable for caches",
        "It behaves exactly like a WeakReference"
      ],
      "correct": "It is collected only when the JVM needs memory (low memory situation), making it suitable for caches"
    },
    {
      "question": "What is the output of the following inner class code?\npublic class Outer {\n    int x = 10;\n    class Inner {\n        int x = 20;\n        void display() {\n            int x = 30;\n            System.out.println(x + \" \" + this.x + \" \" + Outer.this.x);\n        }\n    }\n    public static void main(String[] args) {\n        new Outer().new Inner().display();\n    }\n}",
      "options": [
        "10 20 30",
        "30 10 20",
        "30 20 10",
        "20 30 10"
      ],
      "correct": "30 20 10"
    },
    {
      "question": "Which of the following is true about a static nested class in Java?",
      "options": [
        "It can access the outer class's non-static members directly",
        "It is instantiated using new Outer().new StaticNested()",
        "It can only access static members of the outer class and is instantiated as new Outer.StaticNested()",
        "It acts as a top-level class and has no relationship to the outer class"
      ],
      "correct": "It can only access static members of the outer class and is instantiated as new Outer.StaticNested()"
    },
    {
      "question": "What is an anonymous inner class and when would you typically use it?",
      "options": [
        "A class without a name used to create a single-use instance that extends a class or implements an interface, commonly used for event handlers before Java 8 lambdas",
        "A private inner class that has no access to the outer class",
        "A class that is defined inside a method and can only be used within that method",
        "A class that has no constructors or fields"
      ],
      "correct": "A class without a name used to create a single-use instance that extends a class or implements an interface, commonly used for event handlers before Java 8 lambdas"
    },
    {
      "question": "What is the output of the following String operation?\nString s1 = \"Hello\";\nString s2 = \"Hello\";\nString s3 = new String(\"Hello\");\nSystem.out.println(s1 == s2);\nSystem.out.println(s1 == s3);\nSystem.out.println(s1.equals(s3));",
      "options": [
        "true\\nfalse\\ntrue",
        "false\\nfalse\\ntrue",
        "true\\ntrue\\ntrue",
        "false\\nfalse\\nfalse"
      ],
      "correct": "true\\nfalse\\ntrue"
    },
    {
      "question": "What is the difference between String, StringBuilder, and StringBuffer?",
      "options": [
        "String is mutable; StringBuilder is immutable and thread-safe; StringBuffer is immutable and not thread-safe",
        "String is immutable; StringBuilder is mutable and not thread-safe; StringBuffer is mutable and thread-safe (synchronized)",
        "String and StringBuffer are immutable; StringBuilder is mutable",
        "They are functionally identical but have different memory footprints"
      ],
      "correct": "String is immutable; StringBuilder is mutable and not thread-safe; StringBuffer is mutable and thread-safe (synchronized)"
    },
    {
      "question": "What is the output of this code?\nString s = \"Java Programming\";\nSystem.out.println(s.substring(5, 11));",
      "options": [
        "Progra",
        "Progr",
        "Program",
        " Progr"
      ],
      "correct": "Progra"
    },
    {
      "question": "Which method of the String class splits a string by a regex delimiter and returns a String array?",
      "options": [
        "tokenize(String regex)",
        "split(String regex)",
        "divide(String regex)",
        "parse(String regex)"
      ],
      "correct": "split(String regex)"
    },
    {
      "question": "What is the output of this IO code (assuming file 'test.txt' exists with content 'Java')?\nFileReader fr = new FileReader(\"test.txt\");\nBufferedReader br = new BufferedReader(fr);\nSystem.out.println(br.readLine());\nbr.close();",
      "options": [
        "J",
        "Java",
        "null",
        "IOException at runtime"
      ],
      "correct": "Java"
    },
    {
      "question": "What is the difference between FileInputStream and FileReader in Java IO?",
      "options": [
        "FileInputStream reads characters; FileReader reads bytes",
        "FileInputStream reads raw bytes (binary data); FileReader reads characters using a character encoding (text data)",
        "They are identical; FileReader is just a convenience wrapper with no functional difference",
        "FileReader is faster because it buffers by default"
      ],
      "correct": "FileInputStream reads raw bytes (binary data); FileReader reads characters using a character encoding (text data)"
    },
    {
      "question": "What is the purpose of try-with-resources (introduced in Java 7)?",
      "options": [
        "It allows multiple catch blocks to catch different exceptions",
        "It automatically closes resources that implement AutoCloseable at the end of the try block, even if an exception occurs",
        "It provides better performance by reusing resources across multiple try blocks",
        "It prevents resources from being garbage collected prematurely"
      ],
      "correct": "It automatically closes resources that implement AutoCloseable at the end of the try block, even if an exception occurs"
    },
    {
      "question": "What is the output of the following array code?\nint[] arr = {5, 3, 8, 1, 9, 2};\njava.util.Arrays.sort(arr);\nSystem.out.println(java.util.Arrays.binarySearch(arr, 8));",
      "options": [
        "2",
        "4",
        "3",
        "2 (0-indexed position of 8 after sorting)"
      ],
      "correct": "4"
    },
    {
      "question": "What is the difference between int[] arr1 = new int[5] and int[][] arr2 = new int[3][]?",
      "options": [
        "arr1 is a 1D array of 5 integers; arr2 is a 2D jagged array where each row can have a different length",
        "arr1 is a static array; arr2 is a dynamic array",
        "arr2 is illegal syntax",
        "arr1 allocates memory; arr2 does not allocate memory yet for rows"
      ],
      "correct": "arr1 is a 1D array of 5 integers; arr2 is a 2D jagged array where each row can have a different length"
    },
    {
      "question": "Which Object class method must be overridden alongside hashCode() to maintain the general contract in Java?",
      "options": [
        "toString()",
        "compareTo()",
        "equals()",
        "clone()"
      ],
      "correct": "equals()"
    },
    {
      "question": "What is the contract between equals() and hashCode() in Java?",
      "options": [
        "If a.equals(b) is true, then a.hashCode() must equal b.hashCode(); if hashCodes are equal, equals() must also return true",
        "If a.equals(b) is true, then a.hashCode() must equal b.hashCode(); but equal hashCodes do not guarantee equals() returns true",
        "hashCode() is only used for sorting; equals() is only used for Collections",
        "There is no contract; they can be implemented independently"
      ],
      "correct": "If a.equals(b) is true, then a.hashCode() must equal b.hashCode(); but equal hashCodes do not guarantee equals() returns true"
    },
    {
      "question": "What is the output of the following?\nObject obj = new Object();\nSystem.out.println(obj.toString().startsWith(\"java.lang.Object@\"));",
      "options": [
        "false",
        "true",
        "Compilation error",
        "NullPointerException"
      ],
      "correct": "true"
    },
    {
      "question": "What is the difference between ArrayList and LinkedList in the Java Collections Framework?",
      "options": [
        "ArrayList uses a doubly-linked list; LinkedList uses a dynamic array",
        "ArrayList uses a dynamic array (fast random access, slow insert/delete at middle); LinkedList uses a doubly-linked list (fast insert/delete, slow random access)",
        "LinkedList allows null values; ArrayList does not",
        "ArrayList is thread-safe; LinkedList is not"
      ],
      "correct": "ArrayList uses a dynamic array (fast random access, slow insert/delete at middle); LinkedList uses a doubly-linked list (fast insert/delete, slow random access)"
    },
    {
      "question": "What is the difference between HashMap and TreeMap?",
      "options": [
        "HashMap maintains insertion order; TreeMap maintains sorted (natural) order of keys",
        "HashMap stores entries in a hash table (O(1) avg access, unordered); TreeMap stores entries in a red-black tree (O(log n) access, sorted by keys)",
        "TreeMap allows null keys; HashMap does not",
        "HashMap is synchronized; TreeMap is not"
      ],
      "correct": "HashMap stores entries in a hash table (O(1) avg access, unordered); TreeMap stores entries in a red-black tree (O(log n) access, sorted by keys)"
    },
    {
      "question": "What will this Collections code output?\nList<Integer> list = new ArrayList<>(Arrays.asList(3, 1, 4, 1, 5, 9));\nCollections.sort(list);\nSystem.out.println(list.get(0) + \" \" + list.get(list.size()-1));",
      "options": [
        "3 9",
        "1 9",
        "1 5",
        "3 5"
      ],
      "correct": "1 9"
    },
    {
      "question": "What is the purpose of the Comparable and Comparator interfaces in Java?",
      "options": [
        "Comparable defines a natural ordering within the class (compareTo); Comparator defines an external/custom ordering (compare), useful for multiple sort strategies",
        "Comparator defines natural ordering; Comparable defines external ordering",
        "They are only used for sorting arrays, not Collections",
        "Both are identical; Comparator is just a functional interface version of Comparable"
      ],
      "correct": "Comparable defines a natural ordering within the class (compareTo); Comparator defines an external/custom ordering (compare), useful for multiple sort strategies"
    },
    {
      "question": "What is the difference between HashSet and TreeSet?",
      "options": [
        "HashSet maintains insertion order; TreeSet maintains sorted order",
        "HashSet uses hashing (O(1) ops, no order guarantee); TreeSet uses a red-black tree (O(log n) ops, sorted natural order)",
        "TreeSet allows duplicate elements; HashSet does not",
        "HashSet is thread-safe; TreeSet is not"
      ],
      "correct": "HashSet uses hashing (O(1) ops, no order guarantee); TreeSet uses a red-black tree (O(log n) ops, sorted natural order)"
    },
    {
      "question": "What does the following generic method signature mean?\npublic <T extends Comparable<T>> T findMax(List<T> list)",
      "options": [
        "T can be any type; Comparable is just a hint for the compiler",
        "T must be a type that implements Comparable<T>, ensuring the elements can be compared to each other",
        "T is bounded to only Number subclasses",
        "The method returns a Comparable object, not necessarily T"
      ],
      "correct": "T must be a type that implements Comparable<T>, ensuring the elements can be compared to each other"
    },
    {
      "question": "What is a wildcard in Java Generics? What does List<?> mean?",
      "options": [
        "List<?> means a List that can hold any type of object, but you can only read from it (not add arbitrary elements) safely",
        "List<?> is the same as List<Object>; you can add any type to it",
        "List<?> means an empty list with no type",
        "Wildcards can only be used in method return types"
      ],
      "correct": "List<?> means a List that can hold any type of object, but you can only read from it (not add arbitrary elements) safely"
    },
    {
      "question": "What is the output of the following Enum code?\npublic enum Season { SPRING, SUMMER, FALL, WINTER; }\nSystem.out.println(Season.FALL.ordinal() + \" \" + Season.FALL.name());",
      "options": [
        "3 FALL",
        "2 FALL",
        "2 fall",
        "3 fall"
      ],
      "correct": "2 FALL"
    },
    {
      "question": "Which of the following is a valid Enum feature in Java?",
      "options": [
        "Enums can extend other classes",
        "Enums can implement interfaces and have fields, methods, and constructors",
        "Enum constructors must be public",
        "Enum values can be dynamically added at runtime"
      ],
      "correct": "Enums can implement interfaces and have fields, methods, and constructors"
    },
    {
      "question": "What is a lambda expression in Java 8 and what must the target type be?",
      "options": [
        "A lambda is an anonymous function; the target type must be a functional interface (an interface with exactly one abstract method)",
        "A lambda is a method reference; the target type can be any interface",
        "A lambda is a shorthand for an anonymous class; target type can be abstract class or interface",
        "A lambda must always return a value; void lambdas are not supported"
      ],
      "correct": "A lambda is an anonymous function; the target type must be a functional interface (an interface with exactly one abstract method)"
    },
    {
      "question": "What is the output of the following Java 8 Stream code?\nList<Integer> nums = Arrays.asList(1, 2, 3, 4, 5);\nint result = nums.stream()\n    .filter(n -> n % 2 == 0)\n    .mapToInt(n -> n * n)\n    .sum();\nSystem.out.println(result);",
      "options": [
        "4 16",
        "20",
        "6",
        "9"
      ],
      "correct": "20"
    },
    {
      "question": "What is the difference between map() and flatMap() in Java 8 Streams?",
      "options": [
        "map() transforms elements one-to-one; flatMap() transforms each element to zero or more elements and flattens the result into a single stream",
        "flatMap() applies the function in parallel; map() applies it sequentially",
        "map() only works with numeric streams; flatMap() works with all types",
        "They are identical; flatMap() was introduced to replace map()"
      ],
      "correct": "map() transforms elements one-to-one; flatMap() transforms each element to zero or more elements and flattens the result into a single stream"
    },
    {
      "question": "What does the Optional class in Java 8 solve?",
      "options": [
        "It improves performance by lazily computing values",
        "It wraps a possibly-null value to force explicit handling of the absence of a value, reducing NullPointerExceptions",
        "It is a container for a fixed list of optional configuration values",
        "It replaces null entirely; you cannot have null in Java 8+"
      ],
      "correct": "It wraps a possibly-null value to force explicit handling of the absence of a value, reducing NullPointerExceptions"
    },
    {
      "question": "What is the output of the following?\nOptional<String> opt = Optional.of(\"Java\");\nSystem.out.println(opt.map(String::toUpperCase).orElse(\"Empty\"));",
      "options": [
        "Empty",
        "java",
        "JAVA",
        "Java"
      ],
      "correct": "JAVA"
    },
    {
      "question": "What is a default method in a Java 8 interface?",
      "options": [
        "A method with a default access modifier (package-private)",
        "A concrete method defined in an interface using the 'default' keyword, providing a default implementation that implementing classes can optionally override",
        "A method that is automatically generated if the implementing class doesn't provide one",
        "An abstract method with a default return value"
      ],
      "correct": "A concrete method defined in an interface using the 'default' keyword, providing a default implementation that implementing classes can optionally override"
    },
    {
      "question": "What are method references in Java 8? Which of the following is a valid instance method reference?",
      "options": [
        "String::length applied to Stream<String> using map() — it is NOT valid",
        "String::length is a valid instance method reference that can be used as Function<String, Integer>",
        "Method references can only refer to static methods",
        "String::new is an instance method reference"
      ],
      "correct": "String::length is a valid instance method reference that can be used as Function<String, Integer>"
    },
    {
      "question": "In Java 8 Streams, what is the difference between a terminal and an intermediate operation?",
      "options": [
        "Intermediate operations are lazy and return a Stream; terminal operations trigger processing and produce a result or side-effect",
        "Terminal operations return a Stream; intermediate operations produce a result",
        "Intermediate operations run in parallel; terminal operations run sequentially",
        "They are the same; the distinction is only theoretical"
      ],
      "correct": "Intermediate operations are lazy and return a Stream; terminal operations trigger processing and produce a result or side-effect"
    },
    {
      "question": "What does the Collectors.groupingBy() method do?",
      "options": [
        "It sorts stream elements by a classifier function",
        "It collects stream elements into a Map, grouping them by the result of a classifier function",
        "It partitions stream elements into exactly two groups",
        "It counts elements by category"
      ],
      "correct": "It collects stream elements into a Map, grouping them by the result of a classifier function"
    },
    {
      "question": "What are the key components of JVM Architecture?",
      "options": [
        "Compiler, Linker, Loader, Runtime",
        "Class Loader, Runtime Data Areas (Heap, Stack, Method Area, PC Register, Native Stack), Execution Engine (Interpreter, JIT Compiler)",
        "Source Parser, Bytecode Generator, Native Compiler",
        "Java API, OS Bridge, Memory Manager"
      ],
      "correct": "Class Loader, Runtime Data Areas (Heap, Stack, Method Area, PC Register, Native Stack), Execution Engine (Interpreter, JIT Compiler)"
    },
    {
      "question": "What is stored in the JVM Heap vs the JVM Stack?",
      "options": [
        "Heap stores primitive variables; Stack stores object instances",
        "Heap stores object instances and class metadata; Stack stores method call frames, local variables, and references",
        "Stack stores static variables; Heap stores local variables",
        "Both Heap and Stack store the same types of data; the distinction is only about size"
      ],
      "correct": "Heap stores object instances and class metadata; Stack stores method call frames, local variables, and references"
    },
    {
      "question": "What is Just-In-Time (JIT) compilation in the JVM?",
      "options": [
        "The JVM compiles Java source code to bytecode just before deployment",
        "The JVM compiles frequently executed bytecode into native machine code at runtime to improve performance",
        "JIT compiles .class files ahead of time into native executables",
        "JIT is triggered only when the JVM runs out of interpreted bytecode"
      ],
      "correct": "The JVM compiles frequently executed bytecode into native machine code at runtime to improve performance"
    },
    {
      "question": "What is the purpose of the @Override annotation?",
      "options": [
        "It forces the compiler to generate a new version of the method",
        "It is a marker that tells the compiler to verify the method actually overrides a superclass/interface method, catching errors if it does not",
        "It prevents the method from being overridden further down the hierarchy",
        "It generates boilerplate code for the method at compile time"
      ],
      "correct": "It is a marker that tells the compiler to verify the method actually overrides a superclass/interface method, catching errors if it does not"
    },
    {
      "question": "What does @FunctionalInterface annotation do?",
      "options": [
        "It marks an interface as eligible for use in streams only",
        "It enforces at compile time that the interface has exactly one abstract method, making it usable as a lambda target",
        "It generates the abstract method implementation automatically",
        "It allows the interface to have multiple default methods only"
      ],
      "correct": "It enforces at compile time that the interface has exactly one abstract method, making it usable as a lambda target"
    },
    {
      "question": "What is the @SuppressWarnings annotation used for?",
      "options": [
        "It suppresses runtime exceptions for the annotated element",
        "It tells the compiler to suppress specific compiler warnings for the annotated element (e.g., @SuppressWarnings(\"unchecked\"))",
        "It prevents the annotated method from logging warnings",
        "It disables assertions for the annotated code block"
      ],
      "correct": "It tells the compiler to suppress specific compiler warnings for the annotated element (e.g., @SuppressWarnings(\"unchecked\"))"
    },
    {
      "question": "What is a custom annotation in Java and what is the @Retention meta-annotation used for?",
      "options": [
        "@Retention specifies where the annotation is available: SOURCE (discarded after compile), CLASS (retained in bytecode), or RUNTIME (available via reflection)",
        "@Retention sets the memory scope of the annotation; HEAP means it survives GC",
        "@Retention is not a valid meta-annotation; @Target is used for retention",
        "Custom annotations cannot be retained at runtime"
      ],
      "correct": "@Retention specifies where the annotation is available: SOURCE (discarded after compile), CLASS (retained in bytecode), or RUNTIME (available via reflection)"
    },
    {
      "question": "In Java's HTTP Client API (Java 11+), what is the correct way to send a synchronous GET request?",
      "options": [
        "HttpClient.get(uri).execute()",
        "HttpClient client = HttpClient.newHttpClient();\nHttpRequest req = HttpRequest.newBuilder().uri(URI.create(url)).GET().build();\nHttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());",
        "new URL(url).openStream().read()",
        "HttpConnector.get(url).response()"
      ],
      "correct": "HttpClient client = HttpClient.newHttpClient();\nHttpRequest req = HttpRequest.newBuilder().uri(URI.create(url)).GET().build();\nHttpResponse<String> res = client.send(req, HttpResponse.BodyHandlers.ofString());"
    },
    {
      "question": "What feature was introduced in Java 13/14 as a preview for multi-line string literals?",
      "options": [
        "String blocks using triple quotes (\"\"\"...\"\"\")",
        "Raw strings using backticks (`...`)",
        "Heredoc syntax using @\"\"",
        "Multi-line strings were already supported since Java 8"
      ],
      "correct": "String blocks using triple quotes (\"\"\"...\"\"\")"
    },
    {
      "question": "What is the 'switch expression' feature introduced as a standard in Java 14?",
      "options": [
        "It adds a default case to every switch statement automatically",
        "Switch can now be used as an expression returning a value, supports arrow (->)  labels, and eliminates fall-through by default",
        "Switch expressions can now match on types like instanceof",
        "It allows switch to work on all object types including custom classes"
      ],
      "correct": "Switch can now be used as an expression returning a value, supports arrow (->) labels, and eliminates fall-through by default"
    },
    {
      "question": "What is the output of the following code using a switch expression?\nint day = 3;\nString name = switch (day) {\n    case 1 -> \"Monday\";\n    case 2 -> \"Tuesday\";\n    case 3 -> \"Wednesday\";\n    default -> \"Other\";\n};\nSystem.out.println(name);",
      "options": [
        "Other",
        "Tuesday",
        "Wednesday",
        "Compilation error: switch cannot be used as expression"
      ],
      "correct": "Wednesday"
    },
    {
      "question": "What is the output of the following code?\nint x = 10;\nObject obj = x;\nSystem.out.println(obj instanceof Integer);",
      "options": [
        "false",
        "true",
        "Compilation error",
        "ClassCastException at runtime"
      ],
      "correct": "true"
    },
    {
      "question": "What does the 'volatile' keyword guarantee in Java multithreading?",
      "options": [
        "Mutual exclusion: only one thread can access the variable at a time",
        "Visibility: changes to a volatile variable made by one thread are immediately visible to all other threads; it does NOT guarantee atomicity of compound operations",
        "Atomicity: read-modify-write operations on a volatile variable are atomic",
        "Thread-safety: no synchronization is needed when using volatile"
      ],
      "correct": "Visibility: changes to a volatile variable made by one thread are immediately visible to all other threads; it does NOT guarantee atomicity of compound operations"
    },
    {
      "question": "What is the output of the following?\nString s = \"Hello World\";\nSystem.out.println(s.indexOf(\"World\") + \" \" + s.lastIndexOf('l'));",
      "options": [
        "6 9",
        "5 9",
        "6 8",
        "5 8"
      ],
      "correct": "6 9"
    },
    {
      "question": "What happens when the following code executes?\nList<String> list = new ArrayList<>();\nlist.add(\"A\");\nlist.add(\"B\");\nlist.add(\"C\");\nfor (String s : list) {\n    if (s.equals(\"B\")) list.remove(s);\n}",
      "options": [
        "\"B\" is removed successfully and the loop completes normally",
        "ConcurrentModificationException is thrown",
        "ArrayIndexOutOfBoundsException is thrown",
        "The list remains unchanged"
      ],
      "correct": "ConcurrentModificationException is thrown"
    },
    {
      "question": "What is the purpose of the Iterator's remove() method compared to calling list.remove() inside a for-each loop?",
      "options": [
        "They are identical in behavior",
        "Iterator.remove() safely removes the current element during iteration without throwing ConcurrentModificationException",
        "Iterator.remove() removes all occurrences of an element",
        "list.remove() is safer inside loops than Iterator.remove()"
      ],
      "correct": "Iterator.remove() safely removes the current element during iteration without throwing ConcurrentModificationException"
    },
    {
      "question": "What is the difference between Stack and Deque for stack operations in Java?",
      "options": [
        "Stack is a newer API; Deque is legacy",
        "Stack extends Vector (legacy, synchronized); ArrayDeque implementing Deque is the preferred modern alternative for stack operations",
        "Deque only supports queue operations, not stack operations",
        "They are identical and interchangeable"
      ],
      "correct": "Stack extends Vector (legacy, synchronized); ArrayDeque implementing Deque is the preferred modern alternative for stack operations"
    },
    {
      "question": "What does the following code output?\nMap<String, Integer> map = new HashMap<>();\nmap.put(\"a\", 1);\nmap.put(\"b\", 2);\nmap.put(\"a\", 3);\nSystem.out.println(map.size() + \" \" + map.get(\"a\"));",
      "options": [
        "3 3",
        "3 1",
        "2 3",
        "2 1"
      ],
      "correct": "2 3"
    },
    {
      "question": "What does the computeIfAbsent() method do on a Map?",
      "options": [
        "It checks if a key is absent and throws an exception",
        "If the specified key doesn't exist (or maps to null), it computes a new value using the provided function and inserts it",
        "It replaces the existing value only if the key is already present",
        "It merges an existing value with a computed value"
      ],
      "correct": "If the specified key doesn't exist (or maps to null), it computes a new value using the provided function and inserts it"
    },
    {
      "question": "What is the output of the following code using String.format()?\nSystem.out.println(String.format(\"%-10s|%5d\", \"Java\", 42));",
      "options": [
        "Java      |   42",
        "    Java  |42",
        "Java|   42",
        "Java      |42   "
      ],
      "correct": "Java      |   42"
    },
    {
      "question": "Which collection maintains insertion order AND allows duplicate elements?",
      "options": [
        "HashSet",
        "LinkedHashSet",
        "ArrayList",
        "TreeMap"
      ],
      "correct": "ArrayList"
    },
    {
      "question": "What is the output of the following multithreading code?\nclass MyThread extends Thread {\n    public void run() { System.out.print(\"Thread \"); }\n}\npublic class Test {\n    public static void main(String[] args) {\n        MyThread t = new MyThread();\n        t.run();\n        t.start();\n    }\n}",
      "options": [
        "Thread (once, from start())",
        "Thread Thread (both execute in the main thread)",
        "Thread Thread (t.run() executes in main thread; t.start() in a new thread — order may vary)",
        "Compilation error"
      ],
      "correct": "Thread Thread (t.run() executes in main thread; t.start() in a new thread — order may vary)"
    },
    {
      "question": "What happens if you call start() on a thread that has already completed execution?",
      "options": [
        "The thread restarts from the beginning of its run() method",
        "IllegalThreadStateException is thrown",
        "The call is silently ignored",
        "A new thread with the same run() logic is created"
      ],
      "correct": "IllegalThreadStateException is thrown"
    },
    {
      "question": "Which Java 8 functional interface represents a function that takes two arguments and returns a result?",
      "options": [
        "BiConsumer<T, U>",
        "BiFunction<T, U, R>",
        "BinaryOperator<T>",
        "BiPredicate<T, U>"
      ],
      "correct": "BiFunction<T, U, R>"
    },
    {
      "question": "What is the output of the following stream operation?\nStream.of(\"a\", \"bb\", \"ccc\", \"dd\")\n    .sorted(Comparator.comparingInt(String::length).reversed())\n    .findFirst()\n    .ifPresent(System.out::println);",
      "options": [
        "a",
        "ccc",
        "dd",
        "bb"
      ],
      "correct": "ccc"
    },
    {
      "question": "Which is NOT a valid way to create a thread in Java?",
      "options": [
        "Extending the Thread class and overriding run()",
        "Implementing the Runnable interface and passing to new Thread()",
        "Implementing the Callable interface and passing to new Thread()",
        "Using an ExecutorService with a Runnable task"
      ],
      "correct": "Implementing the Callable interface and passing to new Thread()"
    },
    {
      "question": "What is the purpose of the transient keyword in Java?",
      "options": [
        "It marks a variable as temporary in the JVM stack",
        "It prevents a field from being serialized when the object is written to an ObjectOutputStream",
        "It prevents a field from being garbage collected",
        "It marks a variable as thread-local"
      ],
      "correct": "It prevents a field from being serialized when the object is written to an ObjectOutputStream"
    },
    {
      "question": "What is the difference between deep copy and shallow copy of an object in Java?",
      "options": [
        "Shallow copy duplicates all fields including nested object references (new nested objects); deep copy only copies the reference to nested objects",
        "Shallow copy only copies the reference to nested objects (shared); deep copy duplicates the object and all nested objects recursively (independent)",
        "They produce identical results for primitive-only objects",
        "Deep copy is always implemented by the clone() method; shallow copy requires a copy constructor"
      ],
      "correct": "Shallow copy only copies the reference to nested objects (shared); deep copy duplicates the object and all nested objects recursively (independent)"
    },
    {
      "question": "What does the instanceof pattern matching feature (Java 16 standard) allow?\nif (obj instanceof String s) { ... }",
      "options": [
        "It only checks if obj is a String without any assignment",
        "It checks if obj is a String AND, if so, binds it to variable s within the if block — eliminating the need for an explicit cast",
        "It replaces the cast but still requires manual null checking",
        "Pattern matching is only available in switch statements, not if statements"
      ],
      "correct": "It checks if obj is a String AND, if so, binds it to variable s within the if block — eliminating the need for an explicit cast"
    },
    {
      "question": "What is the output of the following code?\nclass Base {\n    Base() { System.out.print(\"Base \"); }\n}\nclass Child extends Base {\n    Child() { System.out.print(\"Child \"); }\n}\npublic class Test {\n    public static void main(String[] args) {\n        new Child();\n    }\n}",
      "options": [
        "Child",
        "Base",
        "Base Child",
        "Child Base"
      ],
      "correct": "Base Child"
    },
    {
      "question": "What is a WeakReference in Java and what is its primary use case?",
      "options": [
        "An object that can survive GC even with no strong references",
        "A reference that doesn't prevent the referenced object from being garbage collected; used in WeakHashMap for cache-like structures where entries expire when keys are no longer strongly referenced",
        "A reference used to implement soft-deleted objects",
        "A reference that is collected before SoftReferences"
      ],
      "correct": "A reference that doesn't prevent the referenced object from being garbage collected; used in WeakHashMap for cache-like structures where entries expire when keys are no longer strongly referenced"
    },
    {
      "question": "What is the output of the following?\nint[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 99;\nSystem.out.println(a[0]);",
      "options": [
        "1",
        "99",
        "0",
        "ArrayIndexOutOfBoundsException"
      ],
      "correct": "99"
    },
    {
      "question": "Which of the following is true about Java's ConcurrentHashMap?",
      "options": [
        "It locks the entire map for every read and write operation",
        "It uses segment-level (or bucket-level in Java 8+) locking allowing concurrent reads and limited concurrent writes without locking the entire map",
        "It is identical to a synchronized HashMap",
        "It does not allow null keys or null values and throws NullPointerException for all get() calls with a null key"
      ],
      "correct": "It uses segment-level (or bucket-level in Java 8+) locking allowing concurrent reads and limited concurrent writes without locking the entire map"
    },
    {
      "question": "What does the reduce() terminal operation do in Java Streams?\nOptional<Integer> result = Stream.of(1,2,3,4,5).reduce((a, b) -> a + b);",
      "options": [
        "Returns the minimum value in the stream",
        "Repeatedly applies the binary operator to combine elements into a single result; the above returns Optional[15]",
        "Filters the stream down to a single element",
        "Reduces the stream to a Stream<Integer> with one element"
      ],
      "correct": "Repeatedly applies the binary operator to combine elements into a single result; the above returns Optional[15]"
    },
    {
      "question": "What is the difference between throw and throws in Java?",
      "options": [
        "'throw' declares exceptions a method might raise; 'throws' actually raises an exception",
        "'throw' is used to actually throw an exception instance; 'throws' is used in the method signature to declare that the method may throw certain checked exceptions",
        "They are interchangeable keywords",
        "'throw' can only throw RuntimeExceptions; 'throws' handles all Exception types"
      ],
      "correct": "'throw' is used to actually throw an exception instance; 'throws' is used in the method signature to declare that the method may throw certain checked exceptions"
    },
    {
      "question": "What is a local class in Java?",
      "options": [
        "A class defined within a package that has package-private access",
        "A class defined within a method body; it can access final or effectively-final local variables and has access to the enclosing class members",
        "A static nested class with private access",
        "An inner class that can only be instantiated locally within the same file"
      ],
      "correct": "A class defined within a method body; it can access final or effectively-final local variables and has access to the enclosing class members"
    },
    {
      "question": "What is printed by the following code?\nString s = \"abcabc\";\nSystem.out.println(s.replace('a', 'X').substring(2, 5));",
      "options": [
        "cXb",
        "caX",
        "cXb",
        "Xbc"
      ],
      "correct": "cXb"
    },
    {
      "question": "What is the output of the following code?\nList<String> list = Arrays.asList(\"c\", \"a\", \"b\");\nlist.stream()\n    .sorted()\n    .forEach(System.out::print);",
      "options": [
        "cab",
        "abc",
        "bac",
        "cba"
      ],
      "correct": "abc"
    },
    {
      "question": "What is the purpose of the 'super' keyword in Java?",
      "options": [
        "It creates a new instance of the parent class",
        "It refers to the immediate parent class — used to call parent constructors (super()), access parent fields (super.field), or call overridden parent methods (super.method())",
        "It is used to call static methods of the parent class",
        "It overrides the parent class reference entirely"
      ],
      "correct": "It refers to the immediate parent class — used to call parent constructors (super()), access parent fields (super.field), or call overridden parent methods (super.method())"
    },
    {
      "question": "What is covariant return type in Java?",
      "options": [
        "A return type that can be null or a valid value",
        "When an overriding method declares a return type that is a subtype of the return type declared in the overridden parent method",
        "When a method returns the same type as its parameter",
        "It is a feature only available in generic methods"
      ],
      "correct": "When an overriding method declares a return type that is a subtype of the return type declared in the overridden parent method"
    },
    {
      "question": "What is the purpose of the Collectors.toUnmodifiableList() method in Java 10+?",
      "options": [
        "It creates a list that allows nulls but prevents modification",
        "It collects stream elements into an unmodifiable list that throws UnsupportedOperationException on mutation attempts",
        "It is identical to Collectors.toList()",
        "It creates a thread-safe unmodifiable list"
      ],
      "correct": "It collects stream elements into an unmodifiable list that throws UnsupportedOperationException on mutation attempts"
    },
    {
      "question": "What is the output of the following?\nvar list = new ArrayList<String>();\nlist.add(\"Java\");\nlist.add(\"Streams\");\nvar result = list.stream().count();\nSystem.out.println(result);",
      "options": [
        "Compilation error: 'var' is not allowed with generics",
        "2",
        "0",
        "java.lang.Long@..."
      ],
      "correct": "2"
    },
    {
      "question": "What is the text block feature in Java 15 (standard)? What is the output of:\nString json = \"\"\"\n        {\"key\": \"value\"}\n        \"\"\";\nSystem.out.println(json.strip());",
      "options": [
        "{\"key\": \"value\"} (trailing newline stripped)",
        "        {\"key\": \"value\"}         (with leading spaces)",
        "{\"key\": \"value\"}\n (with newline)",
        "Compilation error: text blocks not supported in Java 15"
      ],
      "correct": "{\"key\": \"value\"} (trailing newline stripped)"
    },
    {
      "question": "What is the key difference between an interface default method and a method in an abstract class in Java 8?",
      "options": [
        "Default methods in interfaces cannot access state (fields); abstract class methods can access the class's instance fields",
        "They are functionally identical",
        "Abstract class methods can be private; interface default methods cannot",
        "Default interface methods can only be void"
      ],
      "correct": "Default methods in interfaces cannot access state (fields); abstract class methods can access the class's instance fields"
    },
    {
      "question": "Given: int[] arr = {1,2,3,4,5}; what does Arrays.stream(arr).average().getAsDouble() return?",
      "options": [
        "3",
        "3.0",
        "15.0",
        "OptionalDouble.empty()"
      ],
      "correct": "3.0"
    },
    {
      "question": "Which of the following is NOT a primitive data type in Java?",
      "options": [
        "int",
        "boolean",
        "String",
        "char"
      ],
      "correct": "String"
    },
    {
      "question": "What is the output of the following code snippet? int x = 5; System.out.println(x++ + ++x);",
      "options": [
        "10",
        "11",
        "12",
        "13"
      ],
      "correct": "12"
    },
    {
      "question": "Which access modifier makes a member accessible only within the same package and by subclasses?",
      "options": [
        "private",
        "public",
        "protected",
        "default (no modifier)"
      ],
      "correct": "protected"
    },
    {
      "question": "What does the 'final' keyword mean when applied to a method?",
      "options": [
        "The method cannot be overridden",
        "The method cannot be called",
        "The method returns a constant",
        "The method is static"
      ],
      "correct": "The method cannot be overridden"
    },
    {
      "question": "Which of the following correctly declares an abstract method?",
      "options": [
        "public abstract void method();",
        "public void abstract method();",
        "public abstract method();",
        "abstract public void method() {}"
      ],
      "correct": "public abstract void method();"
    },
    {
      "question": "What is the size of a 'double' variable in Java?",
      "options": [
        "32 bits",
        "64 bits",
        "16 bits",
        "Depends on the JVM"
      ],
      "correct": "64 bits"
    },
    {
      "question": "Which collection class allows null keys and null values and is not synchronized?",
      "options": [
        "Hashtable",
        "HashMap",
        "TreeMap",
        "ConcurrentHashMap"
      ],
      "correct": "HashMap"
    },
    {
      "question": "What is the output of: System.out.println(10 + 20 + \"30\");",
      "options": [
        "102030",
        "3030",
        "102030",
        "1230"
      ],
      "correct": "3030"
    },
    {
      "question": "Which interface must a class implement to be used in a for-each loop?",
      "options": [
        "Iterator",
        "Iterable",
        "Collection",
        "List"
      ],
      "correct": "Iterable"
    },
    {
      "question": "What does the 'volatile' keyword guarantee in Java?",
      "options": [
        "Thread safety for all operations",
        "Visibility of changes to variables across threads",
        "Atomicity of read-modify-write operations",
        "Synchronization of method execution"
      ],
      "correct": "Visibility of changes to variables across threads"
    },
    {
      "question": "Which of the following is a checked exception?",
      "options": [
        "NullPointerException",
        "ArrayIndexOutOfBoundsException",
        "IOException",
        "ArithmeticException"
      ],
      "correct": "IOException"
    },
    {
      "question": "What is the default value of a boolean variable in Java?",
      "options": [
        "true",
        "false",
        "null",
        "0"
      ],
      "correct": "false"
    },
    {
      "question": "Which method is called when an object is garbage collected?",
      "options": [
        "delete()",
        "destroy()",
        "finalize()",
        "cleanup()"
      ],
      "correct": "finalize()"
    },
    {
      "question": "Write a code snippet to create a thread by implementing the Runnable interface.",
      "options": [
        "class MyThread implements Runnable { public void run() {} } Thread t = new Thread(new MyThread());",
        "class MyThread implements Runnable { public void start() {} } Thread t = new Thread(new MyThread());",
        "class MyThread extends Runnable { public void run() {} } Thread t = new MyThread();",
        "class MyThread implements Runnable { public void run() {} } Thread t = new MyThread();"
      ],
      "correct": "class MyThread implements Runnable { public void run() {} } Thread t = new Thread(new MyThread());"
    },
    {
      "question": "What is the purpose of the 'synchronized' keyword?",
      "options": [
        "To create a copy of an object",
        "To allow only one thread to execute a block of code at a time",
        "To speed up execution of a method",
        "To make a variable immutable"
      ],
      "correct": "To allow only one thread to execute a block of code at a time"
    },
    {
      "question": "Which of the following is true about the 'StringBuilder' class?",
      "options": [
        "It is thread-safe",
        "It is immutable",
        "It is faster than StringBuffer for non-multithreaded scenarios",
        "It extends the String class"
      ],
      "correct": "It is faster than StringBuffer for non-multithreaded scenarios"
    },
    {
      "question": "What is the output of: System.out.println(\"Hello\".substring(1, 3));",
      "options": [
        "el",
        "ell",
        "Hel",
        "Hell"
      ],
      "correct": "el"
    },
    {
      "question": "Which design pattern ensures a class has only one instance and provides a global point of access to it?",
      "options": [
        "Factory Pattern",
        "Singleton Pattern",
        "Observer Pattern",
        "Decorator Pattern"
      ],
      "correct": "Singleton Pattern"
    },
    {
      "question": "What does the 'transient' keyword do in Java?",
      "options": [
        "Makes a variable volatile",
        "Prevents a field from being serialized",
        "Makes a variable temporary",
        "Indicates a method is transitory"
      ],
      "correct": "Prevents a field from being serialized"
    },
    {
      "question": "Which of the following statements about the 'equals()' method is correct?",
      "options": [
        "It compares object references by default",
        "It must be overridden to compare content",
        "It is defined in the Object class",
        "All of the above"
      ],
      "correct": "All of the above"
    },
    {
      "question": "Write a lambda expression to sort a List<String> in descending order.",
      "options": [
        "(a, b) -> b.compareTo(a)",
        "(a, b) -> a.compareTo(b)",
        "(a, b) -> { return a > b; }",
        "Collections.sort(list, (a,b) -> a-b)"
      ],
      "correct": "(a, b) -> b.compareTo(a)"
    },
    {
      "question": "What is the purpose of the 'break' statement in a switch case?",
      "options": [
        "To exit the entire program",
        "To terminate the switch block and prevent fall-through",
        "To skip the current iteration of a loop",
        "To return a value from the switch"
      ],
      "correct": "To terminate the switch block and prevent fall-through"
    },
    {
      "question": "Which of the following is a valid declaration of a two-dimensional array?",
      "options": [
        "int[][] arr = new int[5][5];",
        "int[] arr[] = new int[5][5];",
        "int arr[][] = new int[5][5];",
        "All of the above"
      ],
      "correct": "All of the above"
    },
    {
      "question": "What is the result of: Math.floor(3.9);",
      "options": [
        "3.0",
        "4.0",
        "3.9",
        "3"
      ],
      "correct": "3.0"
    },
    {
      "question": "Which exception is thrown when trying to access an array index that is out of bounds?",
      "options": [
        "IndexOutOfBoundsException",
        "ArrayIndexOutOfBoundsException",
        "IllegalArgumentException",
        "NullPointerException"
      ],
      "correct": "ArrayIndexOutOfBoundsException"
    },
    {
      "question": "What is the purpose of the 'this' keyword in Java?",
      "options": [
        "Refers to the superclass",
        "Refers to the current object instance",
        "Refers to the class itself",
        "Creates a new instance of the class"
      ],
      "correct": "Refers to the current object instance"
    },
    {
      "question": "Which of the following is NOT a valid way to create a String in Java?",
      "options": [
        "String s = new String(\"Hello\");",
        "String s = \"Hello\";",
        "String s = String(\"Hello\");",
        "String s = new String(new char[]{'H','e','l','l','o'});"
      ],
      "correct": "String s = String(\"Hello\");"
    },
    {
      "question": "What is the output of: System.out.println(1 + 2 + \"3\" + 4 + 5);",
      "options": [
        "3345",
        "12345",
        "33345",
        "1515"
      ],
      "correct": "3345"
    },
    {
      "question": "Which collection maintains elements in insertion order?",
      "options": [
        "HashSet",
        "TreeSet",
        "LinkedHashSet",
        "ArrayList"
      ],
      "correct": "LinkedHashSet"
    },
    {
      "question": "Write a try-catch block that handles both ArithmeticException and NullPointerException.",
      "options": [
        "try { } catch (ArithmeticException | NullPointerException e) { }",
        "try { } catch (ArithmeticException e) { } catch (NullPointerException e) { }",
        "Both A and B are valid",
        "try { } catch (Exception e) { }"
      ],
      "correct": "Both A and B are valid"
    },
    {
      "question": "What does the 'static' keyword mean when applied to a variable?",
      "options": [
        "The variable cannot be changed",
        "The variable belongs to the class rather than any instance",
        "The variable is local to a method",
        "The variable is thread-safe"
      ],
      "correct": "The variable belongs to the class rather than any instance"
    },
    {
      "question": "Which method is used to start a thread's execution?",
      "options": [
        "run()",
        "start()",
        "execute()",
        "begin()"
      ],
      "correct": "start()"
    },
    {
      "question": "What is the default capacity of an ArrayList?",
      "options": [
        "0",
        "10",
        "16",
        "100"
      ],
      "correct": "10"
    },
    {
      "question": "Which of the following is a marker interface?",
      "options": [
        "Runnable",
        "Serializable",
        "Comparable",
        "Iterable"
      ],
      "correct": "Serializable"
    },
    {
      "question": "What is the output of the following code? int[] arr = {1,2,3}; System.out.println(arr[3]);",
      "options": [
        "0",
        "null",
        "ArrayIndexOutOfBoundsException",
        "Compilation error"
      ],
      "correct": "ArrayIndexOutOfBoundsException"
    },
    {
      "question": "Which operator is used for bitwise AND in Java?",
      "options": [
        "&&",
        "&",
        "|",
        "||"
      ],
      "correct": "&"
    },
    {
      "question": "What is the purpose of the 'instanceof' operator?",
      "options": [
        "To create a new instance of a class",
        "To test whether an object is an instance of a particular class or interface",
        "To compare two objects for equality",
        "To clone an object"
      ],
      "correct": "To test whether an object is an instance of a particular class or interface"
    },
    {
      "question": "Which of the following statements about inheritance is true in Java?",
      "options": [
        "A class can extend multiple classes",
        "An interface can extend multiple interfaces",
        "A class can implement multiple classes",
        "An interface can extend multiple classes"
      ],
      "correct": "An interface can extend multiple interfaces"
    },
    {
      "question": "What is the output of: System.out.println(10 % 3);",
      "options": [
        "3",
        "1",
        "0",
        "3.33"
      ],
      "correct": "1"
    },
    {
      "question": "Which package contains the Collections framework?",
      "options": [
        "java.util",
        "java.lang",
        "java.collections",
        "java.io"
      ],
      "correct": "java.util"
    },
    {
      "question": "Write a code snippet to create an immutable class with a single field 'name'.",
      "options": [
        "public final class Person { private final String name; public Person(String name) { this.name = name; } public String getName() { return name; } }",
        "public class Person { private String name; public Person(String name) { this.name = name; } public String getName() { return name; } }",
        "public final class Person { private String name; public Person(String name) { this.name = name; } public void setName(String name) { this.name = name; } }",
        "public class Person { public final String name; }"
      ],
      "correct": "public final class Person { private final String name; public Person(String name) { this.name = name; } public String getName() { return name; } }"
    },
    {
      "question": "What is the purpose of the 'continue' statement in loops?",
      "options": [
        "To exit the loop entirely",
        "To skip the current iteration and proceed to the next",
        "To restart the loop from the beginning",
        "To pause the loop execution"
      ],
      "correct": "To skip the current iteration and proceed to the next"
    },
    {
      "question": "Which of the following is true about method overloading?",
      "options": [
        "Methods must have the same name and same parameters",
        "Methods must have different return types",
        "Methods must have the same name but different parameter lists",
        "Methods must be in different classes"
      ],
      "correct": "Methods must have the same name but different parameter lists"
    },
    {
      "question": "What is the output of: String s1 = \"Java\"; String s2 = \"Java\"; System.out.println(s1 == s2);",
      "options": [
        "true",
        "false",
        "Compilation error",
        "null"
      ],
      "correct": "true"
    },
    {
      "question": "Which exception is thrown when a null reference is accessed?",
      "options": [
        "NullReferenceException",
        "NullPointerException",
        "IllegalArgumentException",
        "ClassCastException"
      ],
      "correct": "NullPointerException"
    },
    {
      "question": "What is the purpose of the 'enum' keyword in Java?",
      "options": [
        "To define a set of named constants",
        "To enumerate elements in a collection",
        "To count the number of objects created",
        "To create an enumeration of methods"
      ],
      "correct": "To define a set of named constants"
    },
    {
      "question": "Which method is called automatically when an object is created?",
      "options": [
        "init()",
        "create()",
        "constructor",
        "new()"
      ],
      "correct": "constructor"
    },
    {
      "question": "What is the range of the 'byte' data type in Java?",
      "options": [
        "-128 to 127",
        "0 to 255",
        "-32768 to 32767",
        "-2^31 to 2^31-1"
      ],
      "correct": "-128 to 127"
    },
    {
      "question": "Which of the following is a valid functional interface in Java?",
      "options": [
        "Interface with multiple abstract methods",
        "Interface with exactly one abstract method",
        "Interface with no methods",
        "Any interface with the @Functional annotation"
      ],
      "correct": "Interface with exactly one abstract method"
    },
    {
      "question": "Write a code snippet to convert a List<String> to a String[] array.",
      "options": [
        "list.toArray(new String[0]);",
        "(String[]) list.toArray();",
        "list.toArray(String[]::new);",
        "Both A and C are correct"
      ],
      "correct": "Both A and C are correct"
    }
  ],
  "javascript": [
    {
      "question": "Which of the following is the correct way to declare a variable in JavaScript that cannot be reassigned?",
      "options": [
        "let x = 10;",
        "var x = 10;",
        "const x = 10;",
        "static x = 10;"
      ],
      "correct": "const x = 10;"
    },
    {
      "question": "What is the output of: console.log(typeof null);",
      "options": [
        "\"null\"",
        "\"object\"",
        "\"undefined\"",
        "\"number\""
      ],
      "correct": "\"object\""
    },
    {
      "question": "Which of the following is NOT a JavaScript data type?",
      "options": [
        "Symbol",
        "BigInt",
        "Float",
        "Undefined"
      ],
      "correct": "Float"
    },
    {
      "question": "What will the following code output? for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }",
      "options": [
        "0 1 2",
        "3 3 3",
        "0 0 0",
        "1 2 3"
      ],
      "correct": "3 3 3"
    },
    {
      "question": "Which method is used to add an element to the end of an array?",
      "options": [
        "push()",
        "pop()",
        "shift()",
        "unshift()"
      ],
      "correct": "push()"
    },
    {
      "question": "What is the purpose of the 'this' keyword in JavaScript?",
      "options": [
        "Refers to the current function",
        "Refers to the global object by default in non-strict mode",
        "Refers to the parent object of the current execution context",
        "All of the above"
      ],
      "correct": "All of the above"
    },
    {
      "question": "Write a function that returns the sum of all numbers in an array using reduce.",
      "options": [
        "arr.reduce((acc, val) => acc + val, 0)",
        "arr.reduce((acc, val) => acc + val)",
        "arr.reduce((acc, val) => { return acc + val; }, 0)",
        "All of the above are correct"
      ],
      "correct": "All of the above are correct"
    },
    {
      "question": "Which of the following correctly creates a shallow copy of an object?",
      "options": [
        "Object.assign({}, obj)",
        "{ ...obj }",
        "JSON.parse(JSON.stringify(obj))",
        "Both A and B are correct"
      ],
      "correct": "Both A and B are correct"
    },
    {
      "question": "What is a closure in JavaScript?",
      "options": [
        "A function that is immediately invoked",
        "A function that has access to variables from its outer scope even after the outer function has returned",
        "A function that is defined inside an object",
        "A function that takes another function as an argument"
      ],
      "correct": "A function that has access to variables from its outer scope even after the outer function has returned"
    },
    {
      "question": "What is the output of: console.log(0.1 + 0.2 === 0.3);",
      "options": [
        "true",
        "false",
        "undefined",
        "TypeError"
      ],
      "correct": "false"
    },
    {
      "question": "Which array method creates a new array with all elements that pass a test?",
      "options": [
        "map()",
        "filter()",
        "reduce()",
        "forEach()"
      ],
      "correct": "filter()"
    },
    {
      "question": "What does the '=== ' operator do?",
      "options": [
        "Compares only values, not types",
        "Compares both values and types without type coercion",
        "Assigns a value to a variable",
        "Compares references only"
      ],
      "correct": "Compares both values and types without type coercion"
    },
    {
      "question": "Write a promise that resolves after 1 second.",
      "options": [
        "new Promise((resolve) => setTimeout(resolve, 1000))",
        "Promise.delay(1000)",
        "setTimeout(() => Promise.resolve(), 1000)",
        "Promise.resolve().setTimeout(1000)"
      ],
      "correct": "new Promise((resolve) => setTimeout(resolve, 1000))"
    },
    {
      "question": "What is the output of: console.log([] + []);",
      "options": [
        "[]",
        "\"\"",
        "undefined",
        "TypeError"
      ],
      "correct": "\"\""
    },
    {
      "question": "Which of the following is NOT a valid way to define a function in JavaScript?",
      "options": [
        "function foo() {}",
        "const foo = function() {};",
        "const foo = () => {};",
        "def foo(): {}"
      ],
      "correct": "def foo(): {}"
    },
    {
      "question": "What is event delegation in JavaScript?",
      "options": [
        "Attaching an event listener to a parent element to handle events on child elements",
        "Delegating events to a web worker",
        "Passing event objects between functions",
        "Automatically triggering events"
      ],
      "correct": "Attaching an event listener to a parent element to handle events on child elements"
    },
    {
      "question": "What will the following code output? console.log(1 + '2' + 3);",
      "options": [
        "6",
        "123",
        "15",
        "33"
      ],
      "correct": "123"
    },
    {
      "question": "Which method is used to remove the last element from an array and return it?",
      "options": [
        "pop()",
        "push()",
        "shift()",
        "slice()"
      ],
      "correct": "pop()"
    },
    {
      "question": "What is the purpose of the 'async/await' syntax?",
      "options": [
        "To write asynchronous code in a synchronous style",
        "To make functions run faster",
        "To create web workers",
        "To handle errors more easily"
      ],
      "correct": "To write asynchronous code in a synchronous style"
    },
    {
      "question": "Write a function that uses destructuring to extract the 'name' and 'age' properties from an object.",
      "options": [
        "const { name, age } = person;",
        "const name = person.name; const age = person.age;",
        "const [name, age] = person;",
        "Both A and B are correct but A is destructuring"
      ],
      "correct": "Both A and B are correct but A is destructuring"
    },
    {
      "question": "What is the output of: console.log(typeof NaN);",
      "options": [
        "\"NaN\"",
        "\"number\"",
        "\"undefined\"",
        "\"object\""
      ],
      "correct": "\"number\""
    },
    {
      "question": "Which of the following statements about the 'map()' method is true?",
      "options": [
        "It modifies the original array",
        "It returns a new array of the same length",
        "It returns a new array with only elements that pass a test",
        "It executes a function for each array element but returns undefined"
      ],
      "correct": "It returns a new array of the same length"
    },
    {
      "question": "What is the purpose of the 'bind()' method?",
      "options": [
        "To create a new function with a fixed 'this' value",
        "To combine two functions",
        "To attach an event listener",
        "To bind a variable to a scope"
      ],
      "correct": "To create a new function with a fixed 'this' value"
    },
    {
      "question": "What will the following code output? console.log([] == false);",
      "options": [
        "true",
        "false",
        "undefined",
        "TypeError"
      ],
      "correct": "true"
    },
    {
      "question": "Which of the following is a way to prevent default behavior of an event?",
      "options": [
        "event.stopPropagation()",
        "event.preventDefault()",
        "return false",
        "Both B and C are correct"
      ],
      "correct": "Both B and C are correct"
    },
    {
      "question": "What is the output of: console.log(!!\"false\");",
      "options": [
        "false",
        "true",
        "undefined",
        "\"false\""
      ],
      "correct": "true"
    },
    {
      "question": "Write a function that returns a new array containing only unique values from the input array.",
      "options": [
        "[...new Set(arr)]",
        "arr.filter((v, i, a) => a.indexOf(v) === i)",
        "Both A and B are correct",
        "arr.unique()"
      ],
      "correct": "Both A and B are correct"
    },
    {
      "question": "What is the difference between 'let' and 'var'?",
      "options": [
        "let is block-scoped, var is function-scoped",
        "let cannot be redeclared in the same scope",
        "let is not hoisted in the same way as var",
        "All of the above"
      ],
      "correct": "All of the above"
    },
    {
      "question": "What will the following code output? const obj = { a: 1, b: 2 }; const { a, c } = obj; console.log(c);",
      "options": [
        "2",
        "undefined",
        "null",
        "ReferenceError"
      ],
      "correct": "undefined"
    },
    {
      "question": "Which method converts a JSON string into a JavaScript object?",
      "options": [
        "JSON.stringify()",
        "JSON.parse()",
        "JSON.toObject()",
        "JSON.decode()"
      ],
      "correct": "JSON.parse()"
    },
    {
      "question": "What is the purpose of the 'Set' object in JavaScript?",
      "options": [
        "To store unique values of any type",
        "To store key-value pairs",
        "To store ordered lists",
        "To store binary data"
      ],
      "correct": "To store unique values of any type"
    },
    {
      "question": "Write a function that delays execution using setTimeout and returns a promise.",
      "options": [
        "function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }",
        "function delay(ms) { setTimeout(() => {}, ms); }",
        "function delay(ms) { return Promise.setTimeout(ms); }",
        "function delay(ms) { return new Promise((resolve, reject) => { setTimeout(reject, ms); }); }"
      ],
      "correct": "function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }"
    },
    {
      "question": "What is the output of: console.log(3 > 2 > 1);",
      "options": [
        "true",
        "false",
        "undefined",
        "TypeError"
      ],
      "correct": "false"
    },
    {
      "question": "Which of the following is a valid way to create a class in ES6?",
      "options": [
        "class MyClass { constructor() {} }",
        "const MyClass = class { constructor() {} }",
        "Both A and B are valid",
        "function MyClass() { this.constructor = function() {}; }"
      ],
      "correct": "Both A and B are valid"
    },
    {
      "question": "What is the purpose of the 'Symbol' data type?",
      "options": [
        "To create unique identifiers",
        "To represent mathematical symbols",
        "To create private properties",
        "Both A and C are correct"
      ],
      "correct": "Both A and C are correct"
    },
    {
      "question": "What will the following code output? console.log(1 < 2 < 3);",
      "options": [
        "true",
        "false",
        "undefined",
        "TypeError"
      ],
      "correct": "true"
    },
    {
      "question": "Which method is used to flatten an array to a specified depth?",
      "options": [
        "flat()",
        "flatten()",
        "reduce()",
        "concat()"
      ],
      "correct": "flat()"
    },
    {
      "question": "What is a 'callback hell' in JavaScript?",
      "options": [
        "An infinite loop of callbacks",
        "Nested callbacks that become hard to read and maintain",
        "A debugging tool for callbacks",
        "A design pattern for error handling"
      ],
      "correct": "Nested callbacks that become hard to read and maintain"
    },
    {
      "question": "Write a function that checks if a variable is an array.",
      "options": [
        "Array.isArray(variable)",
        "variable instanceof Array",
        "Both A and B are correct",
        "typeof variable === 'array'"
      ],
      "correct": "Both A and B are correct"
    },
    {
      "question": "What is the output of: console.log('5' - 3);",
      "options": [
        "2",
        "53",
        "NaN",
        "TypeError"
      ],
      "correct": "2"
    },
    {
      "question": "Which of the following statements about arrow functions is true?",
      "options": [
        "They have their own 'this' context",
        "They cannot be used as constructors",
        "They cannot use the 'arguments' object",
        "Both B and C are correct"
      ],
      "correct": "Both B and C are correct"
    },
    {
      "question": "What is the purpose of the 'spread' operator (...) in JavaScript?",
      "options": [
        "To spread elements of an iterable into individual elements",
        "To create a shallow copy of an array or object",
        "To pass array elements as arguments to a function",
        "All of the above"
      ],
      "correct": "All of the above"
    },
    {
      "question": "What will the following code output? console.log(!![]);",
      "options": [
        "true",
        "false",
        "[]",
        "undefined"
      ],
      "correct": "true"
    },
    {
      "question": "Which method is used to combine two or more arrays?",
      "options": [
        "concat()",
        "merge()",
        "join()",
        "combine()"
      ],
      "correct": "concat()"
    },
    {
      "question": "What is the output of: console.log(typeof (function() {}));",
      "options": [
        "\"function\"",
        "\"object\"",
        "\"undefined\"",
        "\"array\""
      ],
      "correct": "\"function\""
    },
    {
      "question": "Write a function that throttles another function to execute at most once every specified milliseconds.",
      "options": [
        "function throttle(func, limit) { let inThrottle; return function() { if (!inThrottle) { func.apply(this, arguments); inThrottle = true; setTimeout(() => inThrottle = false, limit); } } }",
        "function throttle(func, limit) { return function() { setTimeout(() => func.apply(this, arguments), limit); } }",
        "function throttle(func, limit) { let lastCall = 0; return function() { const now = Date.now(); if (now - lastCall >= limit) { lastCall = now; func.apply(this, arguments); } } }",
        "Both A and C are valid throttle implementations"
      ],
      "correct": "Both A and C are valid throttle implementations"
    },
    {
      "question": "What is the purpose of the 'WeakMap' object?",
      "options": [
        "A Map with weak references to keys, allowing garbage collection",
        "A Map that only stores weak values",
        "A Map that is not enumerable",
        "Both A and C are correct"
      ],
      "correct": "Both A and C are correct"
    },
    {
      "question": "What will the following code output? console.log([] + {});",
      "options": [
        "[object Object]",
        "{}[]",
        "[]",
        "undefined"
      ],
      "correct": "[object Object]"
    },
    {
      "question": "Which of the following is a valid way to create a deep clone of an object (excluding special cases like Date, RegExp)?",
      "options": [
        "JSON.parse(JSON.stringify(obj))",
        "structuredClone(obj)",
        "_.cloneDeep(obj) (Lodash)",
        "All of the above"
      ],
      "correct": "All of the above"
    },
    {
      "question": "What is the output of: console.log(Number(\"123abc\"));",
      "options": [
        "123",
        "NaN",
        "undefined",
        "0"
      ],
      "correct": "NaN"
    },
    {
      "question": "What is the output of: console.log(typeof null)?",
      "options": [
        "null",
        "undefined",
        "object",
        "string"
      ],
      "correct": "object"
    },
    {
      "question": "Which of the following correctly explains the difference between 'var', 'let', and 'const' in JavaScript?",
      "options": [
        "'var' is block-scoped; 'let' and 'const' are function-scoped",
        "'var' is function-scoped and hoisted; 'let' and 'const' are block-scoped and not initialized during hoisting",
        "'const' variables can be reassigned; 'let' variables cannot",
        "'let' and 'var' behave identically; only 'const' differs"
      ],
      "correct": "'var' is function-scoped and hoisted; 'let' and 'const' are block-scoped and not initialized during hoisting"
    },
    {
      "question": "What does the following code output?\n\nconsole.log(0.1 + 0.2 === 0.3);",
      "options": [
        "true",
        "false",
        "undefined",
        "NaN"
      ],
      "correct": "false"
    },
    {
      "question": "Which operator returns the data type of a variable as a string?",
      "options": [
        "instanceof",
        "typeof",
        "datatype()",
        "type"
      ],
      "correct": "typeof"
    },
    {
      "question": "What is the result of: console.log(5 == '5') and console.log(5 === '5') respectively?",
      "options": [
        "false, false",
        "true, true",
        "true, false",
        "false, true"
      ],
      "correct": "true, false"
    },
    {
      "question": "What will this code output?\n\nlet x = 10;\nif (x > 5) {\n  let x = 20;\n  console.log(x);\n}\nconsole.log(x);",
      "options": [
        "20, 20",
        "10, 10",
        "20, 10",
        "10, 20"
      ],
      "correct": "20, 10"
    },
    {
      "question": "What does the nullish coalescing operator (??) do?",
      "options": [
        "Returns the left operand if it is falsy, otherwise the right",
        "Returns the right operand only if the left is null or undefined",
        "Acts as a shorthand for the ternary operator in all cases",
        "Converts null to 0 and undefined to empty string"
      ],
      "correct": "Returns the right operand only if the left is null or undefined"
    },
    {
      "question": "What is the output of this code?\n\nconsole.log(1 + '2' + 3);",
      "options": [
        "6",
        "123",
        "'123'",
        "15"
      ],
      "correct": "123"
    },
    {
      "question": "Which control flow statement is used to exit a switch case block and prevent fall-through?",
      "options": [
        "exit",
        "return",
        "break",
        "continue"
      ],
      "correct": "break"
    },
    {
      "question": "What will this loop print?\n\nfor (let i = 0; i < 3; i++) {\n  if (i === 1) continue;\n  console.log(i);\n}",
      "options": [
        "0, 1, 2",
        "0, 2",
        "1",
        "0, 1"
      ],
      "correct": "0, 2"
    },
    {
      "question": "What is the result of the following code?\n\nconst obj = { a: 1, b: 2 };\nconst { a, c = 5 } = obj;\nconsole.log(a, c);",
      "options": [
        "1 undefined",
        "1 5",
        "undefined 5",
        "Error"
      ],
      "correct": "1 5"
    },
    {
      "question": "Which method creates a new object with the specified prototype object?",
      "options": [
        "Object.assign()",
        "Object.create()",
        "Object.new()",
        "Object.prototype()"
      ],
      "correct": "Object.create()"
    },
    {
      "question": "What does Object.freeze() do to an object?",
      "options": [
        "Creates a deep clone of the object",
        "Prevents new properties from being added and existing properties from being modified or deleted",
        "Prevents only deletion of properties, but allows modification",
        "Converts the object to a read-only string"
      ],
      "correct": "Prevents new properties from being added and existing properties from being modified or deleted"
    },
    {
      "question": "What is the output of this code?\n\nconst arr = [1, 2, 3];\nconst [first, ...rest] = arr;\nconsole.log(rest);",
      "options": [
        "[1]",
        "[2, 3]",
        "[1, 2]",
        "[3]"
      ],
      "correct": "[2, 3]"
    },
    {
      "question": "Which Array method returns a new array with only the elements that pass a test?",
      "options": [
        "map()",
        "reduce()",
        "filter()",
        "find()"
      ],
      "correct": "filter()"
    },
    {
      "question": "What does the following code return?\n\n[1, 2, 3].reduce((acc, val) => acc + val, 0);",
      "options": [
        "[1, 2, 3]",
        "6",
        "0",
        "undefined"
      ],
      "correct": "6"
    },
    {
      "question": "What is the difference between Array.prototype.map() and Array.prototype.forEach()?",
      "options": [
        "forEach modifies the original array; map does not",
        "map returns a new array; forEach returns undefined",
        "map can only be used with numbers; forEach works with any type",
        "They are functionally identical"
      ],
      "correct": "map returns a new array; forEach returns undefined"
    },
    {
      "question": "What is the output of this code?\n\nconsole.log([1, 2, 3].map(x => x * 2).filter(x => x > 4));",
      "options": [
        "[2, 4, 6]",
        "[6]",
        "[4, 6]",
        "[5, 6]"
      ],
      "correct": "[6]"
    },
    {
      "question": "What is a closure in JavaScript?",
      "options": [
        "A function that can only be called once",
        "A function that has access to variables in its outer lexical scope even after the outer function has returned",
        "A function with no parameters",
        "A method used to close a browser window"
      ],
      "correct": "A function that has access to variables in its outer lexical scope even after the outer function has returned"
    },
    {
      "question": "What will the following code output?\n\nfunction outer() {\n  let count = 0;\n  return function() {\n    count++;\n    return count;\n  };\n}\nconst inc = outer();\nconsole.log(inc());\nconsole.log(inc());",
      "options": [
        "1, 1",
        "0, 1",
        "1, 2",
        "undefined, undefined"
      ],
      "correct": "1, 2"
    },
    {
      "question": "What is the difference between function declarations and function expressions in terms of hoisting?",
      "options": [
        "Both are fully hoisted",
        "Neither is hoisted",
        "Function declarations are fully hoisted; function expressions are not initialized until runtime",
        "Function expressions are fully hoisted; function declarations are not"
      ],
      "correct": "Function declarations are fully hoisted; function expressions are not initialized until runtime"
    },
    {
      "question": "What does the 'this' keyword refer to inside an arrow function?",
      "options": [
        "The arrow function itself",
        "The global object always",
        "The lexically enclosing context where the arrow function was defined",
        "undefined in strict mode, global in non-strict mode"
      ],
      "correct": "The lexically enclosing context where the arrow function was defined"
    },
    {
      "question": "What is the output of this code?\n\nconst greet = (name = 'World') => `Hello, ${name}!`;\nconsole.log(greet());",
      "options": [
        "Hello, undefined!",
        "Hello, !",
        "Hello, World!",
        "Error"
      ],
      "correct": "Hello, World!"
    },
    {
      "question": "Which of the following is the correct way to call a function with a specific 'this' value and pass arguments one by one?",
      "options": [
        "fn.bind(thisArg, arg1, arg2)",
        "fn.call(thisArg, arg1, arg2)",
        "fn.apply(thisArg, arg1, arg2)",
        "fn.run(thisArg, arg1, arg2)"
      ],
      "correct": "fn.call(thisArg, arg1, arg2)"
    },
    {
      "question": "What is a pure function?",
      "options": [
        "A function written in strict mode only",
        "A function that returns a value and has no side effects, always producing the same output for the same inputs",
        "A function that only accepts primitive types",
        "A function declared with the 'pure' keyword"
      ],
      "correct": "A function that returns a value and has no side effects, always producing the same output for the same inputs"
    },
    {
      "question": "In Node.js, what is the purpose of the 'process.argv' array?",
      "options": [
        "It lists all currently running processes",
        "It contains the command-line arguments passed when the Node.js process was launched",
        "It stores environment variables for the current process",
        "It represents the arguments of the last function call"
      ],
      "correct": "It contains the command-line arguments passed when the Node.js process was launched"
    },
    {
      "question": "What is the Node.js module system's primary mechanism for sharing code between files?",
      "options": [
        "Using the global window object",
        "Using 'import' and 'export' with script tags",
        "Using 'require()' to import and 'module.exports' to export",
        "Using the 'include()' function"
      ],
      "correct": "Using 'require()' to import and 'module.exports' to export"
    },
    {
      "question": "What is the difference between the CommonJS 'require' system and ES Modules 'import' in Node.js?",
      "options": [
        "require is synchronous; ES module imports are asynchronous and statically analyzed",
        "require is only for built-in modules; import is for npm packages",
        "They are identical; 'import' is just newer syntax",
        "require works only on Windows; import works on all platforms"
      ],
      "correct": "require is synchronous; ES module imports are asynchronous and statically analyzed"
    },
    {
      "question": "When reading a file using Node.js's 'fs' module, what is the key difference between fs.readFile() and fs.readFileSync()?",
      "options": [
        "readFile reads the entire file; readFileSync reads line by line",
        "readFile is asynchronous and non-blocking; readFileSync is synchronous and blocks the event loop",
        "readFileSync is faster for large files; readFile is faster for small files",
        "readFile returns a Buffer; readFileSync returns a string"
      ],
      "correct": "readFile is asynchronous and non-blocking; readFileSync is synchronous and blocks the event loop"
    },
    {
      "question": "What does the following Node.js code do?\n\nconst fs = require('fs');\nfs.appendFile('log.txt', 'New entry\\n', (err) => {\n  if (err) throw err;\n});",
      "options": [
        "Creates a new file called log.txt and overwrites it",
        "Appends 'New entry\\n' to log.txt, creating it if it doesn't exist",
        "Reads the contents of log.txt and logs them",
        "Deletes log.txt and recreates it"
      ],
      "correct": "Appends 'New entry\\n' to log.txt, creating it if it doesn't exist"
    },
    {
      "question": "Which Node.js built-in module is used to work with file and directory paths in a cross-platform way?",
      "options": [
        "fs",
        "os",
        "path",
        "url"
      ],
      "correct": "path"
    },
    {
      "question": "In Node.js debugging with the '--inspect' flag, which tool is commonly used to connect to the debugger?",
      "options": [
        "Node's built-in debug console only",
        "Chrome DevTools via chrome://inspect",
        "The npm debug package exclusively",
        "Postman"
      ],
      "correct": "Chrome DevTools via chrome://inspect"
    },
    {
      "question": "What is the Event Loop in Node.js?",
      "options": [
        "A for loop that processes all network requests",
        "A mechanism that allows Node.js to perform non-blocking I/O operations by offloading operations to the system kernel and processing callbacks when complete",
        "The main thread that handles all CPU-intensive tasks",
        "A Node.js-specific implementation of the while loop"
      ],
      "correct": "A mechanism that allows Node.js to perform non-blocking I/O operations by offloading operations to the system kernel and processing callbacks when complete"
    },
    {
      "question": "What is 'callback hell' and what is the primary way to avoid it in modern Node.js?",
      "options": [
        "Using too many callbacks in one file; avoided by reducing function count",
        "Deeply nested callbacks that are hard to read; avoided by using Promises or async/await",
        "Callbacks that are never called; avoided by using try-catch",
        "Synchronous callbacks; avoided by using setTimeout"
      ],
      "correct": "Deeply nested callbacks that are hard to read; avoided by using Promises or async/await"
    },
    {
      "question": "What does 'async/await' in Node.js ultimately rely on under the hood?",
      "options": [
        "Callbacks",
        "Generators",
        "Promises",
        "Event emitters"
      ],
      "correct": "Promises"
    },
    {
      "question": "What will the following code log?\n\nasync function fetchData() {\n  return 42;\n}\nconsole.log(fetchData());",
      "options": [
        "42",
        "undefined",
        "Promise { 42 }",
        "Error: fetchData is not a Promise"
      ],
      "correct": "Promise { 42 }"
    },
    {
      "question": "Which npm package is commonly used in Node.js to make HTTP requests to external APIs?",
      "options": [
        "fs",
        "http",
        "node-fetch or axios",
        "express"
      ],
      "correct": "node-fetch or axios"
    },
    {
      "question": "In an Express.js web server, what does the following code create?\n\nconst app = express();\napp.get('/', (req, res) => {\n  res.send('Hello');\n});",
      "options": [
        "A POST route at the root URL",
        "A GET route at '/' that responds with 'Hello'",
        "A middleware function for all routes",
        "A database connection"
      ],
      "correct": "A GET route at '/' that responds with 'Hello'"
    },
    {
      "question": "In Node.js, what is the 'http' module used for?",
      "options": [
        "Sending emails via HTTP",
        "Creating HTTP servers and making HTTP requests natively without external packages",
        "Parsing HTTP headers only",
        "Managing HTTPS certificates"
      ],
      "correct": "Creating HTTP servers and making HTTP requests natively without external packages"
    },
    {
      "question": "What does the following code accomplish in a Node.js weather app context?\n\nconst url = `https://api.weather.com/v1?q=${encodeURIComponent(city)}&appid=${apiKey}`;",
      "options": [
        "Creates a URL with a raw city string and hardcoded key",
        "Encodes the city name to be URL-safe and embeds it with an API key in the query string",
        "Only works if the city has no special characters",
        "Sends a GET request immediately"
      ],
      "correct": "Encodes the city name to be URL-safe and embeds it with an API key in the query string"
    },
    {
      "question": "When deploying a Node.js app to Heroku, what file tells Heroku how to start the application?",
      "options": [
        "package.json (main field)",
        "Procfile",
        "server.config.js",
        ".env"
      ],
      "correct": "Procfile"
    },
    {
      "question": "What is the purpose of the 'PORT' environment variable when deploying a Node.js app?",
      "options": [
        "To set the MongoDB port",
        "To allow the hosting platform to assign a dynamic port, which the app should listen on",
        "To define the SSH port for deployment",
        "To specify which npm registry to use"
      ],
      "correct": "To allow the hosting platform to assign a dynamic port, which the app should listen on"
    },
    {
      "question": "What does 'process.env' provide in a Node.js application?",
      "options": [
        "A list of all running Node.js processes",
        "Access to environment variables set in the operating system or .env file",
        "The current working directory of the process",
        "Metadata about the installed Node.js version"
      ],
      "correct": "Access to environment variables set in the operating system or .env file"
    },
    {
      "question": "In Mongoose, what is the purpose of defining a Schema?",
      "options": [
        "To create the MongoDB database itself",
        "To define the structure, types, and validation rules for documents in a collection",
        "To write raw SQL queries",
        "To configure the MongoDB connection string"
      ],
      "correct": "To define the structure, types, and validation rules for documents in a collection"
    },
    {
      "question": "What does the following Mongoose code do?\n\nconst User = mongoose.model('User', userSchema);\nconst user = new User({ name: 'Alice' });\nuser.save();",
      "options": [
        "Updates an existing user named Alice",
        "Creates a new User document in MongoDB and saves it",
        "Deletes a user named Alice from the database",
        "Queries for a user named Alice"
      ],
      "correct": "Creates a new User document in MongoDB and saves it"
    },
    {
      "question": "What is the difference between a Promise's .then() and async/await syntax for handling asynchronous operations?",
      "options": [
        ".then() is synchronous; async/await is asynchronous",
        "async/await is syntactic sugar over Promises, making asynchronous code look and behave like synchronous code",
        ".then() can only handle one Promise; async/await handles multiple",
        "They are not interchangeable"
      ],
      "correct": "async/await is syntactic sugar over Promises, making asynchronous code look and behave like synchronous code"
    },
    {
      "question": "In a REST API built with Express and Mongoose, what HTTP method and status code should be used when successfully creating a new resource?",
      "options": [
        "GET with 200",
        "POST with 201",
        "PUT with 200",
        "POST with 200"
      ],
      "correct": "POST with 201"
    },
    {
      "question": "What is the role of middleware in Express.js?",
      "options": [
        "Functions that serve static HTML files",
        "Functions that have access to req, res, and next, and can execute code, modify req/res, or end the request-response cycle",
        "The layer between MongoDB and the Express router",
        "A built-in Express function for JWT authentication"
      ],
      "correct": "Functions that have access to req, res, and next, and can execute code, modify req/res, or end the request-response cycle"
    },
    {
      "question": "What does app.use(express.json()) do in an Express application?",
      "options": [
        "Enables JSON responses for all routes",
        "Parses incoming requests with JSON payloads and makes data available in req.body",
        "Converts all route handler return values to JSON",
        "Validates that all incoming data is valid JSON"
      ],
      "correct": "Parses incoming requests with JSON payloads and makes data available in req.body"
    },
    {
      "question": "How is authentication typically implemented in a Node.js REST API to protect routes?",
      "options": [
        "Using sessions only with express-session",
        "By checking a password on every request in the route handler",
        "Using JSON Web Tokens (JWT) where a token is verified via middleware before reaching protected routes",
        "Node.js has built-in authentication that is enabled via a flag"
      ],
      "correct": "Using JSON Web Tokens (JWT) where a token is verified via middleware before reaching protected routes"
    },
    {
      "question": "In a Mongoose Task model for a multi-user app, what would the following schema field accomplish?\n\nowner: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' }",
      "options": [
        "Stores the user's email as a reference",
        "Creates a foreign key-like reference to a User document by its MongoDB ObjectId",
        "Automatically populates the user's data whenever a task is retrieved",
        "Limits one task per user"
      ],
      "correct": "Creates a foreign key-like reference to a User document by its MongoDB ObjectId"
    },
    {
      "question": "What is the purpose of Mongoose's .populate() method?",
      "options": [
        "To add default values to a schema",
        "To replace a referenced ObjectId with the actual document data from the referenced collection",
        "To insert multiple documents at once",
        "To validate all fields in a document before saving"
      ],
      "correct": "To replace a referenced ObjectId with the actual document data from the referenced collection"
    },
    {
      "question": "In Express.js, how do you implement pagination for a GET /tasks endpoint using query parameters?",
      "options": [
        "Using req.body.page and req.body.limit",
        "Using req.params.page and req.params.limit",
        "Using req.query.page and req.query.limit with Mongoose's .skip() and .limit()",
        "Pagination is handled automatically by Mongoose"
      ],
      "correct": "Using req.query.page and req.query.limit with Mongoose's .skip() and .limit()"
    },
    {
      "question": "What npm package is commonly used to hash passwords securely before storing them in a database?",
      "options": [
        "crypto",
        "md5",
        "bcryptjs",
        "jsonwebtoken"
      ],
      "correct": "bcryptjs"
    },
    {
      "question": "What is the purpose of 'multer' in a Node.js application?",
      "options": [
        "To handle multipart/form-data, primarily used for file uploads",
        "To multiply values in a MongoDB query",
        "To manage multiple MongoDB connections",
        "To compress response bodies"
      ],
      "correct": "To handle multipart/form-data, primarily used for file uploads"
    },
    {
      "question": "What does the following Mongoose middleware do?\n\nuserSchema.pre('save', async function(next) {\n  if (this.isModified('password')) {\n    this.password = await bcrypt.hash(this.password, 8);\n  }\n  next();\n});",
      "options": [
        "Hashes the password after every save",
        "Automatically hashes the password only when it has been modified, before saving to the database",
        "Validates the password format before saving",
        "Sends a hashed password in the response"
      ],
      "correct": "Automatically hashes the password only when it has been modified, before saving to the database"
    },
    {
      "question": "Which package is commonly used to send transactional emails from a Node.js application?",
      "options": [
        "nodemailer or SendGrid",
        "mailparser",
        "emailjs",
        "smtp-handler"
      ],
      "correct": "nodemailer or SendGrid"
    },
    {
      "question": "In the context of Node.js testing with Jest, what does the describe() block do?",
      "options": [
        "Executes an asynchronous test",
        "Groups related tests together for organization",
        "Defines a test assertion",
        "Mocks a module"
      ],
      "correct": "Groups related tests together for organization"
    },
    {
      "question": "What is the purpose of jest.fn() when testing Node.js code?",
      "options": [
        "To run tests in a separate process",
        "To create a mock function that can track calls, arguments, and return values",
        "To assert that a function throws an error",
        "To import the Jest testing framework"
      ],
      "correct": "To create a mock function that can track calls, arguments, and return values"
    },
    {
      "question": "What npm package is commonly used alongside Jest to test Express HTTP endpoints without starting a live server?",
      "options": [
        "axios",
        "supertest",
        "http-mock",
        "nock"
      ],
      "correct": "supertest"
    },
    {
      "question": "What is the core difference between unit tests and integration tests in a Node.js context?",
      "options": [
        "Unit tests test the entire application; integration tests test individual functions",
        "Unit tests test individual functions in isolation; integration tests test how multiple parts of the system work together",
        "Integration tests are faster than unit tests",
        "Unit tests require a running server; integration tests do not"
      ],
      "correct": "Unit tests test individual functions in isolation; integration tests test how multiple parts of the system work together"
    },
    {
      "question": "In Socket.io, what is the difference between socket.emit() and io.emit()?",
      "options": [
        "socket.emit sends to all clients; io.emit sends to one",
        "socket.emit sends a message to that specific client only; io.emit broadcasts to all connected clients",
        "io.emit is used on the client side; socket.emit on the server side",
        "They are identical"
      ],
      "correct": "socket.emit sends a message to that specific client only; io.emit broadcasts to all connected clients"
    },
    {
      "question": "What event does Socket.io fire when a new client connects to the server?",
      "options": [
        "'message'",
        "'connect'",
        "'connection'",
        "'open'"
      ],
      "correct": "'connection'"
    },
    {
      "question": "In a Socket.io chat app, what does socket.to(room).emit('event', data) do?",
      "options": [
        "Sends the event to all clients including the sender in the specified room",
        "Sends the event to all clients in the specified room except the sender",
        "Sends the event only to the sender",
        "Broadcasts globally to all rooms"
      ],
      "correct": "Sends the event to all clients in the specified room except the sender"
    },
    {
      "question": "What is the purpose of Express Router in a large Node.js application?",
      "options": [
        "To manage database connections",
        "To modularize route definitions, grouping related routes into separate files",
        "To replace the need for middleware",
        "To automatically generate API documentation"
      ],
      "correct": "To modularize route definitions, grouping related routes into separate files"
    },
    {
      "question": "What does app.use('/api/users', userRouter) do in Express?",
      "options": [
        "Creates a new user automatically at the /api/users endpoint",
        "Mounts the userRouter middleware at the /api/users path prefix",
        "Restricts all routes to the /api/users path",
        "Proxies all requests to an external users API"
      ],
      "correct": "Mounts the userRouter middleware at the /api/users path prefix"
    },
    {
      "question": "In the Express generator, what is the default template engine used?",
      "options": [
        "EJS",
        "Handlebars",
        "Jade/Pug",
        "Mustache"
      ],
      "correct": "Jade/Pug"
    },
    {
      "question": "What is req.params used for in an Express route defined as GET /users/:id?",
      "options": [
        "To access query string parameters like ?sort=asc",
        "To access the named route segments, e.g. req.params.id would contain the user's id",
        "To access data sent in the request body",
        "To access HTTP request headers"
      ],
      "correct": "To access the named route segments, e.g. req.params.id would contain the user's id"
    },
    {
      "question": "What is the Passport.js library used for in an Express application?",
      "options": [
        "Database schema validation",
        "Authentication middleware that supports various strategies like local, OAuth, and JWT",
        "Password hashing and salting",
        "Session management only"
      ],
      "correct": "Authentication middleware that supports various strategies like local, OAuth, and JWT"
    },
    {
      "question": "In a MongoDB-connected Express app, what is the recommended way to handle a failed database connection?",
      "options": [
        "Ignore the error and let the app run without a database",
        "Log the error and exit the process or implement retry logic",
        "Restart the server automatically with process.restart()",
        "Switch to a local file-based storage automatically"
      ],
      "correct": "Log the error and exit the process or implement retry logic"
    },
    {
      "question": "What does the following JavaScript code output?\n\nPromise.resolve(1)\n  .then(x => x + 1)\n  .then(x => { throw new Error('err') })\n  .catch(err => console.log('caught'));",
      "options": [
        "2, then throws uncaught error",
        "caught",
        "1",
        "Error: err"
      ],
      "correct": "caught"
    },
    {
      "question": "What is the output of this code?\n\nconst arr = [1, [2, [3, [4]]]];\nconsole.log(arr.flat(Infinity));",
      "options": [
        "[1, [2, [3, [4]]]]",
        "[1, 2, [3, [4]]]",
        "[1, 2, 3, 4]",
        "Error: flat() does not accept Infinity"
      ],
      "correct": "[1, 2, 3, 4]"
    },
    {
      "question": "What does the optional chaining operator (?.) do in JavaScript?",
      "options": [
        "Returns the default value if the left side is false",
        "Safely accesses nested properties, returning undefined if any intermediate value is null or undefined instead of throwing an error",
        "Chains multiple Promises together",
        "Checks if a variable is defined"
      ],
      "correct": "Safely accesses nested properties, returning undefined if any intermediate value is null or undefined instead of throwing an error"
    },
    {
      "question": "What is the output of the following?\n\nconst a = [1, 2, 3];\nconst b = a;\nb.push(4);\nconsole.log(a.length);",
      "options": [
        "3",
        "4",
        "undefined",
        "Error"
      ],
      "correct": "4"
    },
    {
      "question": "What does JSON.parse(JSON.stringify(obj)) accomplish?",
      "options": [
        "A shallow clone of the object",
        "A deep clone of the object, but it fails with functions, undefined, and circular references",
        "Converts the object to a string permanently",
        "Validates that an object is valid JSON"
      ],
      "correct": "A deep clone of the object, but it fails with functions, undefined, and circular references"
    },
    {
      "question": "What is the result of this code?\n\nconsole.log(typeof NaN);",
      "options": [
        "NaN",
        "undefined",
        "number",
        "string"
      ],
      "correct": "number"
    },
    {
      "question": "In JavaScript, what is the purpose of Symbol()?",
      "options": [
        "To create a special numeric type",
        "To create a unique and immutable primitive value, often used as object property keys to avoid naming collisions",
        "To define private class methods",
        "To create a reference to a DOM element"
      ],
      "correct": "To create a unique and immutable primitive value, often used as object property keys to avoid naming collisions"
    },
    {
      "question": "What does this code log?\n\nconst obj = { a: 1 };\nObject.defineProperty(obj, 'b', { value: 2, writable: false, enumerable: false });\nconsole.log(Object.keys(obj));",
      "options": [
        "['a', 'b']",
        "['a']",
        "['b']",
        "[]"
      ],
      "correct": "['a']"
    },
    {
      "question": "What is the purpose of the 'yargs' package in a Node.js CLI application?",
      "options": [
        "To parse and handle command-line arguments in a structured way",
        "To compress files from the command line",
        "To execute shell commands from Node.js",
        "To manage environment variables in .env files"
      ],
      "correct": "To parse and handle command-line arguments in a structured way"
    },
    {
      "question": "What does the EventEmitter class in Node.js allow you to do?",
      "options": [
        "Send HTTP events to the browser",
        "Create objects that can emit named events and register listeners that are called when those events occur",
        "Emit browser DOM events from Node.js",
        "Create WebSocket connections"
      ],
      "correct": "Create objects that can emit named events and register listeners that are called when those events occur"
    },
    {
      "question": "In Node.js, what is a stream and why is it beneficial for reading large files?",
      "options": [
        "A stream is a synchronous file reader; it's faster because it avoids callbacks",
        "A stream allows reading data in chunks, so the entire file doesn't need to be loaded into memory at once",
        "A stream is a network connection protocol built into Node.js",
        "Streams are only useful for video data"
      ],
      "correct": "A stream allows reading data in chunks, so the entire file doesn't need to be loaded into memory at once"
    },
    {
      "question": "What is the purpose of package-lock.json in a Node.js project?",
      "options": [
        "To lock the Node.js version for the project",
        "To record the exact versions of all installed dependencies, ensuring reproducible installs across environments",
        "To prevent other developers from installing new packages",
        "To store private API keys securely"
      ],
      "correct": "To record the exact versions of all installed dependencies, ensuring reproducible installs across environments"
    },
    {
      "question": "What does the following Express code do?\n\napp.use((err, req, res, next) => {\n  console.error(err.stack);\n  res.status(500).send('Something broke!');\n});",
      "options": [
        "Creates a standard route handler for all GET requests",
        "Defines a global error-handling middleware (identified by 4 parameters) that catches errors passed to next(err)",
        "Handles 404 not found errors",
        "Validates request bodies for all routes"
      ],
      "correct": "Defines a global error-handling middleware (identified by 4 parameters) that catches errors passed to next(err)"
    },
    {
      "question": "In Mongoose, what is the difference between .find() and .findOne()?",
      "options": [
        ".find() returns the first match; .findOne() returns all matches",
        ".findOne() returns the first matching document or null; .find() returns an array of all matching documents",
        "They are identical",
        ".findOne() is for SQL databases; .find() is for MongoDB"
      ],
      "correct": ".findOne() returns the first matching document or null; .find() returns an array of all matching documents"
    },
    {
      "question": "What is the HTTP method used to partially update a resource in a RESTful API?",
      "options": [
        "PUT",
        "POST",
        "PATCH",
        "UPDATE"
      ],
      "correct": "PATCH"
    },
    {
      "question": "In Mongoose, how would you query for all tasks where 'completed' is true, sorted by 'createdAt' descending?",
      "options": [
        "Task.find({ completed: true }).sort('-createdAt')",
        "Task.get({ completed: true }).orderBy('createdAt', 'desc')",
        "Task.filter({ completed: true }).sort({ createdAt: -1 })",
        "Task.query({ completed: true, sort: '-createdAt' })"
      ],
      "correct": "Task.find({ completed: true }).sort('-createdAt')"
    },
    {
      "question": "What does the following Node.js code accomplish?\n\nconst path = require('path');\nconst publicPath = path.join(__dirname, '../public');\napp.use(express.static(publicPath));",
      "options": [
        "Serves files from the 'public' folder as static assets",
        "Creates a new directory called 'public'",
        "Compiles static assets at build time",
        "Restricts access to files in the public directory"
      ],
      "correct": "Serves files from the 'public' folder as static assets"
    },
    {
      "question": "What is the purpose of CORS (Cross-Origin Resource Sharing) in an Express API?",
      "options": [
        "To compress API responses",
        "To control which origins are allowed to make requests to the API, preventing unauthorized cross-origin access",
        "To enable HTTPS on the Express server",
        "To manage database connections across multiple origins"
      ],
      "correct": "To control which origins are allowed to make requests to the API, preventing unauthorized cross-origin access"
    },
    {
      "question": "In a Node.js Task app with authentication, what is the purpose of storing user-specific tokens in a 'tokens' array on the User model?",
      "options": [
        "To allow a user to be logged in on multiple devices simultaneously",
        "To store the user's password history",
        "To limit the number of tasks a user can create",
        "To cache API responses for the user"
      ],
      "correct": "To allow a user to be logged in on multiple devices simultaneously"
    },
    {
      "question": "What does the following code output?\n\nconst p = new Promise((resolve, reject) => {\n  reject('error');\n  resolve('success');\n});\np.catch(e => console.log(e));",
      "options": [
        "success",
        "error",
        "Both 'error' and 'success'",
        "undefined"
      ],
      "correct": "error"
    },
    {
      "question": "In Express.js, what happens when you call next() inside a middleware function?",
      "options": [
        "The response is sent back to the client",
        "The next matching route handler or middleware in the stack is called",
        "The server moves to the next HTTP request",
        "The current middleware is re-executed"
      ],
      "correct": "The next matching route handler or middleware in the stack is called"
    },
    {
      "question": "What is the output of this JavaScript code?\n\nconst map = new Map();\nmap.set('a', 1);\nmap.set('b', 2);\nconsole.log(map.size);",
      "options": [
        "undefined",
        "2",
        "1",
        "{ a: 1, b: 2 }"
      ],
      "correct": "2"
    },
    {
      "question": "What does Promise.all() do when one of the Promises rejects?",
      "options": [
        "It ignores the rejection and waits for all others to settle",
        "It immediately rejects with the reason of the first rejection",
        "It resolves with an array containing the error for the failed promise",
        "It retries the failed promise up to 3 times"
      ],
      "correct": "It immediately rejects with the reason of the first rejection"
    },
    {
      "question": "In Node.js, what is the purpose of the 'dotenv' package?",
      "options": [
        "To create .dot files for Git configuration",
        "To load environment variables from a .env file into process.env during development",
        "To validate environment variables at startup",
        "To encrypt sensitive configuration values"
      ],
      "correct": "To load environment variables from a .env file into process.env during development"
    },
    {
      "question": "What is middleware order significance in Express.js?",
      "options": [
        "Order does not matter; Express automatically determines the correct sequence",
        "Middleware is executed in the order it is defined; incorrect ordering can cause routes to be unreachable or middleware to be skipped",
        "Only error-handling middleware is order-sensitive",
        "Middleware order matters only for authentication"
      ],
      "correct": "Middleware is executed in the order it is defined; incorrect ordering can cause routes to be unreachable or middleware to be skipped"
    },
    {
      "question": "What is the difference between MongoDB's insertOne() and Mongoose's .save() method?",
      "options": [
        "They are identical",
        "insertOne() is a raw MongoDB driver method; .save() is a Mongoose method that also runs schema validations and middleware hooks",
        ".save() only updates existing documents; insertOne() only creates new ones",
        "insertOne() runs middleware; .save() does not"
      ],
      "correct": "insertOne() is a raw MongoDB driver method; .save() is a Mongoose method that also runs schema validations and middleware hooks"
    },
    {
      "question": "What does this JavaScript code log?\n\nfunction foo() {\n  console.log(this);\n}\nconst bar = foo.bind({ name: 'Test' });\nbar();",
      "options": [
        "undefined",
        "{ name: 'Test' }",
        "The global object",
        "foo function object"
      ],
      "correct": "{ name: 'Test' }"
    },
    {
      "question": "In Node.js, what is the difference between require('module') and require('./module')?",
      "options": [
        "They are identical",
        "require('module') looks for a built-in or npm package in node_modules; require('./module') loads a local file relative to the current file",
        "require('./module') is asynchronous; require('module') is synchronous",
        "require('module') only works for built-in modules; npm packages use import"
      ],
      "correct": "require('module') looks for a built-in or npm package in node_modules; require('./module') loads a local file relative to the current file"
    },
    {
      "question": "What will this Node.js code output, assuming it runs successfully?\n\nsetTimeout(() => console.log('timeout'), 0);\nPromise.resolve().then(() => console.log('promise'));\nconsole.log('sync');",
      "options": [
        "timeout, promise, sync",
        "sync, timeout, promise",
        "sync, promise, timeout",
        "promise, sync, timeout"
      ],
      "correct": "sync, promise, timeout"
    },
    {
      "question": "In Express, what does res.json() do differently from res.send() when passed an object?",
      "options": [
        "res.json() sets the Content-Type to application/json and stringifies the object; res.send() may not set the correct Content-Type",
        "They behave identically for objects",
        "res.send() is faster; res.json() is for large payloads",
        "res.json() compresses the response; res.send() does not"
      ],
      "correct": "res.json() sets the Content-Type to application/json and stringifies the object; res.send() may not set the correct Content-Type"
    },
    {
      "question": "What is a race condition in the context of async Node.js code?",
      "options": [
        "When two setTimeout calls fire at the same time",
        "When the outcome of a program depends on the unpredictable timing of multiple asynchronous operations",
        "When a Promise rejects before it resolves",
        "When Node.js runs out of memory processing concurrent requests"
      ],
      "correct": "When the outcome of a program depends on the unpredictable timing of multiple asynchronous operations"
    },
    {
      "question": "In an Express app using Passport.js local strategy, what is the role of the 'verify callback'?",
      "options": [
        "To hash the user's password before login",
        "To find the user in the database and verify credentials, then call done() with the user or false",
        "To serialize the user into the session",
        "To define which routes require authentication"
      ],
      "correct": "To find the user in the database and verify credentials, then call done() with the user or false"
    },
    {
      "question": "What is the correct way to handle async errors in an Express route so they reach the error-handling middleware?",
      "options": [
        "Wrap the logic in a try-catch and call next(err) in the catch block",
        "Throw the error directly inside the async function",
        "Use process.on('uncaughtException') inside the route",
        "Express automatically catches async errors in route handlers"
      ],
      "correct": "Wrap the logic in a try-catch and call next(err) in the catch block"
    }
  ],
  "mongodb": [
    {
      "question": "Which of the following correctly describes the structure of a document in MongoDB?",
      "options": [
        "Tabular format with rows and columns",
        "JSON-like format with key-value pairs",
        "XML format with nested tags",
        "Key-value store with no schema"
      ],
      "correct": "JSON-like format with key-value pairs"
    },
    {
      "question": "What is the default port on which MongoDB runs?",
      "options": [
        "27017",
        "3306",
        "5432",
        "8080"
      ],
      "correct": "27017"
    },
    {
      "question": "Which command is used to switch to a specific database in MongoDB shell?",
      "options": [
        "switch db_name",
        "change db_name",
        "use db_name",
        "select db_name"
      ],
      "correct": "use db_name"
    },
    {
      "question": "Given a collection 'users', write a query to find all documents where the 'age' field is greater than 25.",
      "options": [
        "db.users.find({ age: { $gt: 25 } })",
        "db.users.find({ age > 25 })",
        "db.users.find({ age: { >: 25 } })",
        "db.users.find({ $gt: { age: 25 } })"
      ],
      "correct": "db.users.find({ age: { $gt: 25 } })"
    },
    {
      "question": "Which operator is used to update a field by incrementing its value in MongoDB?",
      "options": [
        "$inc",
        "$add",
        "$increment",
        "$sum"
      ],
      "correct": "$inc"
    },
    {
      "question": "What does the '_id' field represent in a MongoDB document?",
      "options": [
        "An optional user-defined identifier",
        "A unique primary key automatically generated if omitted",
        "A foreign key reference to another collection",
        "A timestamp of document creation"
      ],
      "correct": "A unique primary key automatically generated if omitted"
    },
    {
      "question": "Write a MongoDB query to delete all documents from the 'orders' collection where the 'status' field equals 'cancelled'.",
      "options": [
        "db.orders.remove({ status: 'cancelled' })",
        "db.orders.delete({ status: 'cancelled' })",
        "db.orders.deleteMany({ status: 'cancelled' })",
        "Both A and C are correct"
      ],
      "correct": "Both A and C are correct"
    },
    {
      "question": "Which of the following is NOT a valid MongoDB data type?",
      "options": [
        "ObjectId",
        "Date",
        "Array",
        "Tuple"
      ],
      "correct": "Tuple"
    },
    {
      "question": "What is the purpose of indexing in MongoDB?",
      "options": [
        "To encrypt data for security",
        "To improve query performance",
        "To enforce data types",
        "To automatically shard data"
      ],
      "correct": "To improve query performance"
    },
    {
      "question": "Which aggregation stage is used to filter documents in an aggregation pipeline?",
      "options": [
        "$filter",
        "$where",
        "$match",
        "$search"
      ],
      "correct": "$match"
    },
    {
      "question": "Given a collection 'products', write a query to sort all documents by 'price' in descending order.",
      "options": [
        "db.products.sort({ price: -1 })",
        "db.products.find().sort({ price: -1 })",
        "db.products.find().orderBy({ price: 'desc' })",
        "db.products.find().sort({ price: 'desc' })"
      ],
      "correct": "db.products.find().sort({ price: -1 })"
    },
    {
      "question": "What does the $group aggregation stage do?",
      "options": [
        "Groups documents by a specified key and performs accumulations",
        "Removes duplicate documents from the result set",
        "Joins documents from multiple collections",
        "Sorts documents within groups"
      ],
      "correct": "Groups documents by a specified key and performs accumulations"
    },
    {
      "question": "Which of the following is true about MongoDB transactions?",
      "options": [
        "Transactions are only available in the Enterprise edition",
        "Transactions support multi-document ACID compliance across replicasets",
        "Transactions cannot span multiple operations",
        "Transactions automatically shard data"
      ],
      "correct": "Transactions support multi-document ACID compliance across replicasets"
    },
    {
      "question": "Write a query to create an ascending index on the 'email' field in the 'users' collection.",
      "options": [
        "db.users.createIndex({ email: 1 })",
        "db.users.addIndex({ email: 'asc' })",
        "db.users.index({ email: 1 })",
        "db.users.createIndex({ email: 'ascending' })"
      ],
      "correct": "db.users.createIndex({ email: 1 })"
    },
    {
      "question": "What is a covered query in MongoDB?",
      "options": [
        "A query that uses encryption",
        "A query answered entirely from an index without examining documents",
        "A query that returns all fields",
        "A query that hides sensitive data"
      ],
      "correct": "A query answered entirely from an index without examining documents"
    },
    {
      "question": "Which operator is used to perform a logical OR in MongoDB queries?",
      "options": [
        "$or",
        "||",
        "$logical_or",
        "$any"
      ],
      "correct": "$or"
    },
    {
      "question": "Given a collection 'employees', write an update query to set the 'salary' field to 50000 for all documents where 'department' is 'Engineering'.",
      "options": [
        "db.employees.updateMany({ department: 'Engineering' }, { $set: { salary: 50000 } })",
        "db.employees.update({ department: 'Engineering' }, { salary: 50000 })",
        "db.employees.setMany({ department: 'Engineering' }, { salary: 50000 })",
        "db.employees.modify({ department: 'Engineering' }, { $set: { salary: 50000 } })"
      ],
      "correct": "db.employees.updateMany({ department: 'Engineering' }, { $set: { salary: 50000 } })"
    },
    {
      "question": "What is the purpose of sharding in MongoDB?",
      "options": [
        "To replicate data across multiple servers for high availability",
        "To horizontally partition data across multiple servers for scalability",
        "To compress data for storage efficiency",
        "To encrypt data at rest"
      ],
      "correct": "To horizontally partition data across multiple servers for scalability"
    },
    {
      "question": "Which of the following correctly creates a capped collection named 'logs' with a maximum size of 1 megabyte?",
      "options": [
        "db.createCollection('logs', { capped: true, size: 1048576 })",
        "db.createCappedCollection('logs', { size: 1MB })",
        "db.logs.createCapped({ size: 1048576 })",
        "db.create('logs', { capped: true, maxSize: 1048576 })"
      ],
      "correct": "db.createCollection('logs', { capped: true, size: 1048576 })"
    },
    {
      "question": "What does the $lookup stage do in MongoDB aggregation?",
      "options": [
        "Performs a self-join on the same collection",
        "Performs a left outer join with another collection",
        "Looks up environmental variables",
        "Caches query results for faster access"
      ],
      "correct": "Performs a left outer join with another collection"
    },
    {
      "question": "Write a query to find all documents in 'products' where the 'tags' array contains the value 'electronics'.",
      "options": [
        "db.products.find({ tags: 'electronics' })",
        "db.products.find({ tags: { $contains: 'electronics' } })",
        "db.products.find({ tags: { $in: ['electronics'] } })",
        "db.products.find({ $arrayContains: { tags: 'electronics' } })"
      ],
      "correct": "db.products.find({ tags: 'electronics' })"
    },
    {
      "question": "What is the role of a primary node in a MongoDB replica set?",
      "options": [
        "It only serves read queries",
        "It accepts all write operations and is the source for replication",
        "It acts as a backup and never accepts writes",
        "It distributes queries to secondary nodes"
      ],
      "correct": "It accepts all write operations and is the source for replication"
    },
    {
      "question": "Which aggregation operator is used to concatenate strings?",
      "options": [
        "$concat",
        "$merge",
        "$join",
        "$addStrings"
      ],
      "correct": "$concat"
    },
    {
      "question": "Given a collection 'sales' with documents containing 'amount' and 'date' fields, write an aggregation pipeline to calculate the total sales amount per month.",
      "options": [
        "db.sales.aggregate([ { $group: { _id: { $month: '$date' }, total: { $sum: '$amount' } } } ])",
        "db.sales.aggregate([ { $project: { month: $month('$date'), total: '$amount' } }, { $group: { _id: '$month', total: { $sum: '$total' } } } ])",
        "db.sales.aggregate([ { $group: { _id: { month: { $month: '$date' } }, total: { $sum: '$amount' } } } ])",
        "Both A and C are correct"
      ],
      "correct": "Both A and C are correct"
    },
    {
      "question": "What does the 'explain()' method do in MongoDB?",
      "options": [
        "Provides execution statistics and query plan details",
        "Exports data to a JSON file",
        "Explains the schema of a collection",
        "Lists all indexes on a collection"
      ],
      "correct": "Provides execution statistics and query plan details"
    },
    {
      "question": "Which of the following is a valid way to perform a text search in MongoDB?",
      "options": [
        "db.articles.find({ $text: { $search: 'mongodb' } })",
        "db.articles.find({ content: /mongodb/ })",
        "Both A and B are valid",
        "db.articles.textSearch('mongodb')"
      ],
      "correct": "Both A and B are valid"
    },
    {
      "question": "Write a query to delete the 'users' collection completely from the current database.",
      "options": [
        "db.users.drop()",
        "db.users.delete()",
        "db.dropCollection('users')",
        "db.users.remove({})"
      ],
      "correct": "db.users.drop()"
    },
    {
      "question": "What is the purpose of the $unwind stage in aggregation?",
      "options": [
        "Deconstructs an array field into multiple documents",
        "Removes null values from arrays",
        "Sorts array elements in ascending order",
        "Flattens nested objects"
      ],
      "correct": "Deconstructs an array field into multiple documents"
    },
    {
      "question": "Which read concern level in MongoDB provides the highest consistency guarantee?",
      "options": [
        "local",
        "available",
        "majority",
        "linearizable"
      ],
      "correct": "linearizable"
    },
    {
      "question": "Given a collection 'students', write a query to find all documents where the 'scores' array has at least 5 elements.",
      "options": [
        "db.students.find({ $where: 'this.scores.length >= 5' })",
        "db.students.find({ scores: { $size: { $gte: 5 } } })",
        "db.students.find({ 'scores.5': { $exists: true } })",
        "db.students.find({ scores: { $gte: 5 } })"
      ],
      "correct": "db.students.find({ $where: 'this.scores.length >= 5' })"
    },
    {
      "question": "What is the difference between $push and $addToSet update operators?",
      "options": [
        "$push adds an item to an array; $addToSet adds an item only if not already present",
        "$push adds to the beginning; $addToSet adds to the end",
        "$push works on strings; $addToSet works on numbers",
        "There is no difference; they are aliases"
      ],
      "correct": "$push adds an item to an array; $addToSet adds an item only if not already present"
    },
    {
      "question": "Which command is used to check the status of a replica set?",
      "options": [
        "rs.status()",
        "replica.status()",
        "db.replicaSetStatus()",
        "sh.status()"
      ],
      "correct": "rs.status()"
    },
    {
      "question": "Write a query to find the second highest 'salary' from the 'employees' collection.",
      "options": [
        "db.employees.find().sort({ salary: -1 }).skip(1).limit(1)",
        "db.employees.find({ salary: { $lt: db.employees.find().sort({ salary: -1 })[0].salary } }).sort({ salary: -1 }).limit(1)",
        "Both A and B are correct approaches",
        "db.employees.aggregate([ { $sort: { salary: -1 } }, { $skip: 1 }, { $limit: 1 } ])"
      ],
      "correct": "Both A and B are correct approaches"
    },
    {
      "question": "What does the 'ttl' index do in MongoDB?",
      "options": [
        "Sets a time-to-live for documents, automatically deleting them after a specified duration",
        "Limits the number of documents in a collection",
        "Encrypts documents after a certain time",
        "Caches documents temporarily"
      ],
      "correct": "Sets a time-to-live for documents, automatically deleting them after a specified duration"
    },
    {
      "question": "Which of the following correctly performs a bulk write operation?",
      "options": [
        "db.collection.bulkWrite([ { insertOne: { document: { name: 'A' } } }, { updateOne: { filter: { name: 'B' }, update: { $set: { name: 'C' } } } } ])",
        "db.collection.insertMany([{name:'A'},{name:'B'}])",
        "db.collection.bulkInsert([{name:'A'},{name:'B'}])",
        "Both A and B are bulk operations"
      ],
      "correct": "Both A and B are bulk operations"
    },
    {
      "question": "What is the purpose of the 'mongod' process?",
      "options": [
        "The MongoDB shell client",
        "The primary daemon process for MongoDB database",
        "A backup utility for MongoDB",
        "A monitoring tool for MongoDB performance"
      ],
      "correct": "The primary daemon process for MongoDB database"
    },
    {
      "question": "Given a nested document structure { 'address': { 'city': 'New York', 'zip': 10001 } }, write a query to find all users living in New York.",
      "options": [
        "db.users.find({ 'address.city': 'New York' })",
        "db.users.find({ address: { city: 'New York' } })",
        "db.users.find({ address.city: { $eq: 'New York' } })",
        "Both A and C are correct"
      ],
      "correct": "Both A and C are correct"
    },
    {
      "question": "What does the $regex operator do?",
      "options": [
        "Performs regular expression pattern matching on string fields",
        "Registers a new expression in the aggregation pipeline",
        "Replaces text in a string",
        "Validates email formats automatically"
      ],
      "correct": "Performs regular expression pattern matching on string fields"
    },
    {
      "question": "Write an aggregation query to get the distinct values of the 'category' field from the 'products' collection.",
      "options": [
        "db.products.distinct('category')",
        "db.products.aggregate([ { $group: { _id: '$category' } } ])",
        "Both A and B are correct",
        "db.products.find().distinct('category')"
      ],
      "correct": "Both A and B are correct"
    },
    {
      "question": "What is the purpose of the 'writeConcern' in MongoDB?",
      "options": [
        "Specifies the level of acknowledgment requested for write operations",
        "Encrypts write operations",
        "Compresses data before writing",
        "Validates schema before writing"
      ],
      "correct": "Specifies the level of acknowledgment requested for write operations"
    },
    {
      "question": "Which of the following is true about ObjectId in MongoDB?",
      "options": [
        "It is a 12-byte identifier typically containing timestamp, machine ID, process ID, and counter",
        "It is a string that must be manually generated",
        "It can only be used for the _id field",
        "It is encrypted by default"
      ],
      "correct": "It is a 12-byte identifier typically containing timestamp, machine ID, process ID, and counter"
    },
    {
      "question": "Given a collection 'events' with a 'timestamp' field, write a query to find all events from the last 7 days.",
      "options": [
        "db.events.find({ timestamp: { $gte: new Date(new Date() - 7*24*60*60*1000) } })",
        "db.events.find({ timestamp: { $gt: ISODate('2023-01-01') } })",
        "db.events.find({ timestamp: { $lastDays: 7 } })",
        "db.events.find({ $where: 'this.timestamp > new Date() - 7*24*60*60*1000' })"
      ],
      "correct": "db.events.find({ timestamp: { $gte: new Date(new Date() - 7*24*60*60*1000) } })"
    },
    {
      "question": "What does the '$out' stage do in an aggregation pipeline?",
      "options": [
        "Outputs the results to a specified collection, overwriting if it exists",
        "Sends output to a file system",
        "Prints output to the console",
        "Exports results to a different database"
      ],
      "correct": "Outputs the results to a specified collection, overwriting if it exists"
    },
    {
      "question": "Which command creates a backup of a MongoDB database?",
      "options": [
        "mongodump",
        "mongobackup",
        "db.backup()",
        "mongosave"
      ],
      "correct": "mongodump"
    },
    {
      "question": "Write a query to add a new field 'bonus' with value 1000 to all documents in 'employees' where 'experience' > 5.",
      "options": [
        "db.employees.updateMany({ experience: { $gt: 5 } }, { $set: { bonus: 1000 } })",
        "db.employees.update({ experience: { $gt: 5 } }, { $addField: { bonus: 1000 } })",
        "db.employees.updateMany({ experience: { $gt: 5 } }, { $add: { bonus: 1000 } })",
        "db.employees.addField({ experience: { $gt: 5 } }, { bonus: 1000 })"
      ],
      "correct": "db.employees.updateMany({ experience: { $gt: 5 } }, { $set: { bonus: 1000 } })"
    },
    {
      "question": "What is a 'sparse index' in MongoDB?",
      "options": [
        "An index that only contains entries for documents that have the indexed field",
        "An index that compresses data to save space",
        "An index that is stored on a separate disk",
        "An index that expires after a certain time"
      ],
      "correct": "An index that only contains entries for documents that have the indexed field"
    },
    {
      "question": "Which of the following aggregation stages is used for reshaping documents by including/excluding fields?",
      "options": [
        "$project",
        "$reshape",
        "$select",
        "$fields"
      ],
      "correct": "$project"
    },
    {
      "question": "Given a collection 'logs' with field 'message', write a query to find documents where 'message' contains the word 'error' (case-insensitive).",
      "options": [
        "db.logs.find({ message: /error/i })",
        "db.logs.find({ message: { $regex: 'error', $options: 'i' } })",
        "db.logs.find({ $text: { $search: 'error' } })",
        "Both A and B are correct"
      ],
      "correct": "Both A and B are correct"
    },
    {
      "question": "What is the default behavior of MongoDB when a query returns more than 101 documents?",
      "options": [
        "It returns a cursor that can be iterated",
        "It returns only the first 101 documents",
        "It throws an error",
        "It automatically paginates the results"
      ],
      "correct": "It returns a cursor that can be iterated"
    },
    {
      "question": "Write a query to rename the field 'oldName' to 'newName' in all documents of the 'data' collection.",
      "options": [
        "db.data.updateMany({}, { $rename: { 'oldName': 'newName' } })",
        "db.data.renameField({ oldName: 'newName' })",
        "db.data.update({}, { $rename: { 'oldName': 'newName' } }, { multi: true })",
        "Both A and C are correct"
      ],
      "correct": "Both A and C are correct"
    }
  ],
  "spring": [
    {
      "question": "What is the Spring IoC (Inversion of Control) container responsible for?",
      "options": [
        "Managing HTTP requests and responses",
        "Creating, configuring, and managing the lifecycle of beans and their dependencies",
        "Handling database transactions automatically",
        "Compiling Java source files at runtime"
      ],
      "correct": "Creating, configuring, and managing the lifecycle of beans and their dependencies"
    },
    {
      "question": "What is Dependency Injection in the context of Spring Framework?",
      "options": [
        "A design pattern where objects create their own dependencies internally",
        "A technique where the Spring container injects the required dependencies into a bean rather than the bean creating them",
        "A way to inject SQL queries into Spring beans",
        "A method to inject JavaScript into Spring MVC views"
      ],
      "correct": "A technique where the Spring container injects the required dependencies into a bean rather than the bean creating them"
    },
    {
      "question": "Which Spring XML configuration correctly performs setter injection for a 'name' property?",
      "options": [
        "<bean id='emp' class='Employee'><constructor-arg value='John'/></bean>",
        "<bean id='emp' class='Employee'><property name='name' value='John'/></bean>",
        "<bean id='emp' class='Employee'><inject name='name' value='John'/></bean>",
        "<bean id='emp' class='Employee'><set name='name' value='John'/></bean>"
      ],
      "correct": "<bean id='emp' class='Employee'><property name='name' value='John'/></bean>"
    },
    {
      "question": "What is the difference between setter injection and constructor injection in Spring?",
      "options": [
        "Setter injection is mandatory; constructor injection is optional",
        "Constructor injection injects dependencies via the constructor at object creation time; setter injection injects via setter methods after construction",
        "Setter injection is only for primitive types; constructor injection is for objects",
        "They are identical internally; the choice is purely stylistic with no functional difference"
      ],
      "correct": "Constructor injection injects dependencies via the constructor at object creation time; setter injection injects via setter methods after construction"
    },
    {
      "question": "Which two Spring bean lifecycle callback methods are called after a bean is initialized and before it is destroyed?",
      "options": [
        "onStart() and onStop()",
        "init-method and destroy-method (or @PostConstruct and @PreDestroy)",
        "afterInit() and beforeDestroy()",
        "setup() and teardown()"
      ],
      "correct": "init-method and destroy-method (or @PostConstruct and @PreDestroy)"
    },
    {
      "question": "What is the default bean scope in Spring?",
      "options": [
        "prototype",
        "request",
        "singleton",
        "session"
      ],
      "correct": "singleton"
    },
    {
      "question": "What is the difference between 'singleton' and 'prototype' bean scopes in Spring?",
      "options": [
        "Singleton creates one instance per class; prototype creates one instance per method call",
        "Singleton creates a single shared instance per Spring container; prototype creates a new instance every time the bean is requested",
        "Prototype is the default scope; singleton must be explicitly declared",
        "Singleton beans are thread-safe by default; prototype beans are not"
      ],
      "correct": "Singleton creates a single shared instance per Spring container; prototype creates a new instance every time the bean is requested"
    },
    {
      "question": "What does the 'dependency-check' attribute in a Spring bean definition do?",
      "options": [
        "It validates that all dependencies are in the classpath at compile time",
        "It ensures that all properties of the bean are set during initialization, throwing an exception if any are unsatisfied",
        "It checks for circular dependencies and resolves them automatically",
        "It verifies that all dependencies are available in the Maven repository"
      ],
      "correct": "It ensures that all properties of the bean are set during initialization, throwing an exception if any are unsatisfied"
    },
    {
      "question": "What is an 'inner bean' in Spring XML configuration?",
      "options": [
        "A bean defined inside a Java inner class",
        "A bean defined inline within another bean's property or constructor-arg element, not accessible from outside",
        "A bean with a prototype scope nested inside a singleton bean",
        "A private bean accessible only within the same XML configuration file"
      ],
      "correct": "A bean defined inline within another bean's property or constructor-arg element, not accessible from outside"
    },
    {
      "question": "Which Spring XML element is used to inject a list of values into a bean property?",
      "options": [
        "<array>",
        "<collection>",
        "<list>",
        "<items>"
      ],
      "correct": "<list>"
    },
    {
      "question": "What does the 'autowire' attribute in a Spring bean definition do?",
      "options": [
        "It automatically generates setter methods for the bean",
        "It tells the Spring container to automatically resolve and inject collaborating beans without explicit configuration",
        "It validates that all wired beans are of the correct type at startup",
        "It enables AOP proxying for the bean automatically"
      ],
      "correct": "It tells the Spring container to automatically resolve and inject collaborating beans without explicit configuration"
    },
    {
      "question": "What is the difference between autowire='byName' and autowire='byType' in Spring?",
      "options": [
        "byName matches beans by their Java class name; byType matches by their XML id",
        "byName injects by matching the property name to a bean id; byType injects by matching the property's type to a bean type in the container",
        "byType is the default; byName must be explicitly enabled",
        "They are identical; both match by bean id"
      ],
      "correct": "byName injects by matching the property name to a bean id; byType injects by matching the property's type to a bean type in the container"
    },
    {
      "question": "Which annotation is used to mark a class as a Spring-managed component for component scanning?",
      "options": [
        "@Bean",
        "@Component",
        "@Inject",
        "@Managed"
      ],
      "correct": "@Component"
    },
    {
      "question": "What is the difference between @Component, @Service, @Repository, and @Controller in Spring?",
      "options": [
        "They have entirely different behaviors and cannot be used interchangeably",
        "All are specializations of @Component; @Service, @Repository, and @Controller add semantic meaning and may enable additional framework features like exception translation",
        "@Service is for REST endpoints; @Repository is for SOAP services",
        "@Controller is for console applications; @Component is for web apps only"
      ],
      "correct": "All are specializations of @Component; @Service, @Repository, and @Controller add semantic meaning and may enable additional framework features like exception translation"
    },
    {
      "question": "What does @Autowired do when applied to a field or constructor in Spring?",
      "options": [
        "It creates a new instance of the field's class",
        "It tells Spring to automatically inject a matching bean into that field or constructor parameter",
        "It makes the field publicly accessible from other beans",
        "It marks the field as a primary bean qualifier"
      ],
      "correct": "It tells Spring to automatically inject a matching bean into that field or constructor parameter"
    },
    {
      "question": "What happens if Spring finds multiple beans of the same type when using @Autowired?",
      "options": [
        "Spring picks the first one alphabetically",
        "Spring throws a NoUniqueBeanDefinitionException; this can be resolved using @Qualifier or @Primary",
        "Spring injects all matching beans as a list automatically",
        "Spring picks the most recently defined bean"
      ],
      "correct": "Spring throws a NoUniqueBeanDefinitionException; this can be resolved using @Qualifier or @Primary"
    },
    {
      "question": "In Spring JDBC, what is the purpose of JdbcTemplate?",
      "options": [
        "To generate SQL queries automatically from entity classes",
        "To simplify JDBC operations by handling connection management, exception translation, and resource cleanup",
        "To provide an ORM layer over JDBC",
        "To cache all SQL results in memory automatically"
      ],
      "correct": "To simplify JDBC operations by handling connection management, exception translation, and resource cleanup"
    },
    {
      "question": "What does the JdbcTemplate.query() method return and what interface is typically used to map rows?",
      "options": [
        "A ResultSet object mapped using ResultSetExtractor only",
        "A List mapped using RowMapper, which maps each row of a ResultSet to a Java object",
        "A Map<String, Object> for each row automatically",
        "A Stream of SQL row data"
      ],
      "correct": "A List mapped using RowMapper, which maps each row of a ResultSet to a Java object"
    },
    {
      "question": "What is the role of Spring ORM in integrating Hibernate with Spring?",
      "options": [
        "Spring ORM replaces Hibernate with its own ORM implementation",
        "Spring ORM provides integration support for ORM frameworks like Hibernate, managing SessionFactory, transactions, and exception translation",
        "Spring ORM automatically generates database schemas from Java classes",
        "Spring ORM is only for JPA and does not support Hibernate directly"
      ],
      "correct": "Spring ORM provides integration support for ORM frameworks like Hibernate, managing SessionFactory, transactions, and exception translation"
    },
    {
      "question": "In Spring MVC, what is the role of the DispatcherServlet?",
      "options": [
        "It serves static files like CSS and JavaScript",
        "It acts as the front controller, receiving all HTTP requests and delegating them to the appropriate handler (controller)",
        "It is responsible for rendering JSP views directly",
        "It manages the database connection pool for all requests"
      ],
      "correct": "It acts as the front controller, receiving all HTTP requests and delegating them to the appropriate handler (controller)"
    },
    {
      "question": "What does the @RequestMapping annotation do in a Spring MVC controller?",
      "options": [
        "It injects the HTTP request object into the method",
        "It maps HTTP requests to specific handler methods or classes based on URL and HTTP method",
        "It configures the view resolver for the controller",
        "It validates request parameters automatically"
      ],
      "correct": "It maps HTTP requests to specific handler methods or classes based on URL and HTTP method"
    },
    {
      "question": "How does a Spring MVC controller send data to a UI view using the Model object?",
      "options": [
        "By returning the data directly as a String from the handler method",
        "By adding attributes to the Model object, which are then accessible in the view template as variables",
        "By storing data in the HttpSession explicitly",
        "By writing directly to the HttpServletResponse output stream"
      ],
      "correct": "By adding attributes to the Model object, which are then accessible in the view template as variables"
    },
    {
      "question": "What is the purpose of @RequestParam in a Spring MVC controller method?",
      "options": [
        "To map a path variable from the URL",
        "To extract a query parameter or form field value from the HTTP request and bind it to a method parameter",
        "To inject the entire request body as a Java object",
        "To validate that a request parameter is not null"
      ],
      "correct": "To extract a query parameter or form field value from the HTTP request and bind it to a method parameter"
    },
    {
      "question": "What is the difference between @RequestParam and @PathVariable in Spring MVC?",
      "options": [
        "They are identical; both extract values from the URL",
        "@RequestParam extracts query string parameters (e.g., ?name=John); @PathVariable extracts template variables from the URI path (e.g., /users/{id})",
        "@PathVariable is for POST requests; @RequestParam is for GET requests",
        "@RequestParam requires the parameter to be mandatory; @PathVariable allows optional parameters"
      ],
      "correct": "@RequestParam extracts query string parameters (e.g., ?name=John); @PathVariable extracts template variables from the URI path (e.g., /users/{id})"
    },
    {
      "question": "What is ModelMap in Spring MVC and how does it differ from Model?",
      "options": [
        "ModelMap is for REST APIs; Model is for MVC views",
        "ModelMap extends LinkedHashMap and is an implementation of Model; both serve the same purpose of passing data to views, but ModelMap provides additional Map operations",
        "Model is used in Spring Boot; ModelMap is only for Spring MVC",
        "ModelMap automatically serializes data to JSON; Model does not"
      ],
      "correct": "ModelMap extends LinkedHashMap and is an implementation of Model; both serve the same purpose of passing data to views, but ModelMap provides additional Map operations"
    },
    {
      "question": "In Spring MVC with ORM, what annotation is used to demarcate a transactional method?",
      "options": [
        "@Commit",
        "@Transactional",
        "@Rollback",
        "@Atomic"
      ],
      "correct": "@Transactional"
    },
    {
      "question": "What is Spring AOP (Aspect-Oriented Programming) used for?",
      "options": [
        "Building asynchronous APIs",
        "Modularizing cross-cutting concerns like logging, security, and transaction management by defining them in a separate aspect rather than scattering them across the codebase",
        "Replacing Spring MVC's controller layer",
        "Automatically generating REST endpoints from service classes"
      ],
      "correct": "Modularizing cross-cutting concerns like logging, security, and transaction management by defining them in a separate aspect rather than scattering them across the codebase"
    },
    {
      "question": "In Spring AOP, what is a 'pointcut'?",
      "options": [
        "The actual code that runs when an aspect is triggered",
        "An expression that defines which join points (method executions) an advice should be applied to",
        "The object returned after an aspect intercepts a method",
        "A Spring bean that manages all aspect configurations"
      ],
      "correct": "An expression that defines which join points (method executions) an advice should be applied to"
    },
    {
      "question": "What is the difference between @Before, @After, and @Around advice in Spring AOP?",
      "options": [
        "@Before runs before and after; @After only runs after; @Around is for exceptions",
        "@Before runs before the method; @After runs after (regardless of outcome); @Around wraps the method execution, allowing control before, after, and around the join point",
        "@Around is the only one that can prevent method execution; the others are informational only",
        "They are identical and can be used interchangeably"
      ],
      "correct": "@Before runs before the method; @After runs after (regardless of outcome); @Around wraps the method execution, allowing control before, after, and around the join point"
    },
    {
      "question": "What is Java-based Spring configuration and how is it enabled?",
      "options": [
        "Using @SpringConfig on the main class",
        "Using @Configuration on a class to define beans with @Bean methods, replacing XML configuration",
        "Using properties files to configure bean definitions",
        "Enabling a flag in pom.xml to use Java instead of XML"
      ],
      "correct": "Using @Configuration on a class to define beans with @Bean methods, replacing XML configuration"
    },
    {
      "question": "What does @ComponentScan do in a Java-based Spring configuration class?",
      "options": [
        "It scans for available Spring Boot starters in the classpath",
        "It tells Spring to scan the specified packages for @Component-annotated classes and register them as beans",
        "It validates all components for proper annotations",
        "It generates component documentation automatically"
      ],
      "correct": "It tells Spring to scan the specified packages for @Component-annotated classes and register them as beans"
    },
    {
      "question": "What is Spring Boot's auto-configuration and what annotation enables it?",
      "options": [
        "Spring Boot reads your code and writes configuration for you, enabled by @AutoConfig",
        "Spring Boot automatically configures beans based on the classpath, properties, and existing beans, enabled by @EnableAutoConfiguration (included in @SpringBootApplication)",
        "Auto-configuration is enabled by including spring-boot-starter in pom.xml only",
        "It is always active and cannot be disabled"
      ],
      "correct": "Spring Boot automatically configures beans based on the classpath, properties, and existing beans, enabled by @EnableAutoConfiguration (included in @SpringBootApplication)"
    },
    {
      "question": "What does the @SpringBootApplication annotation combine?",
      "options": [
        "@Component, @Service, and @Repository",
        "@Configuration, @EnableAutoConfiguration, and @ComponentScan",
        "@SpringConfig, @AutoWire, and @Scan",
        "@RestController, @RequestMapping, and @EnableWebMvc"
      ],
      "correct": "@Configuration, @EnableAutoConfiguration, and @ComponentScan"
    },
    {
      "question": "What is an embedded server in Spring Boot and what is the default?",
      "options": [
        "A virtual machine bundled with the application; default is JBoss",
        "A servlet container packaged within the application JAR so no external server installation is needed; default is Tomcat",
        "A mock server used for testing; default is MockMvc",
        "A cloud server provisioned automatically; default is AWS"
      ],
      "correct": "A servlet container packaged within the application JAR so no external server installation is needed; default is Tomcat"
    },
    {
      "question": "What is the purpose of 'application.properties' or 'application.yml' in a Spring Boot project?",
      "options": [
        "To define the database schema for the application",
        "To externalize configuration properties like server port, database URL, and logging levels",
        "To list all Spring Boot starter dependencies",
        "To configure the build tool (Maven/Gradle)"
      ],
      "correct": "To externalize configuration properties like server port, database URL, and logging levels"
    },
    {
      "question": "What is Spring Data JPA and what problem does it solve?",
      "options": [
        "A Spring module for raw JDBC operations with type-safe queries",
        "A Spring module that reduces boilerplate data access code by providing repository interfaces with built-in CRUD operations and query generation",
        "A replacement for Hibernate that uses SQL instead of JPQL",
        "A caching layer that stores JPA entities in memory"
      ],
      "correct": "A Spring module that reduces boilerplate data access code by providing repository interfaces with built-in CRUD operations and query generation"
    },
    {
      "question": "What does extending JpaRepository<T, ID> give you in Spring Data JPA?",
      "options": [
        "Only the save() and findById() methods",
        "Full CRUD operations, pagination, sorting, and the ability to define custom query methods",
        "A direct connection to the database without Hibernate",
        "Automatic REST endpoint generation"
      ],
      "correct": "Full CRUD operations, pagination, sorting, and the ability to define custom query methods"
    },
    {
      "question": "How does Spring Data JPA derive a query from a method named 'findByLastNameAndEmail'?",
      "options": [
        "It throws an error because custom method names are not supported",
        "Spring parses the method name and automatically generates a JPQL query based on the naming convention (findBy + field names + conditions)",
        "It requires a corresponding @Query annotation to work",
        "It executes a full table scan and filters in Java"
      ],
      "correct": "Spring parses the method name and automatically generates a JPQL query based on the naming convention (findBy + field names + conditions)"
    },
    {
      "question": "What annotation is used to define a custom JPQL or native SQL query on a Spring Data JPA repository method?",
      "options": [
        "@SQL",
        "@Query",
        "@HQL",
        "@NativeQuery"
      ],
      "correct": "@Query"
    },
    {
      "question": "In a Spring Boot REST API, what does @RestController do?",
      "options": [
        "It combines @Controller and @ResponseBody, making every method return data serialized directly to the HTTP response body",
        "It restricts the controller to only handle REST requests",
        "It is the same as @Controller but only for GET requests",
        "It automatically generates Swagger documentation for the controller"
      ],
      "correct": "It combines @Controller and @ResponseBody, making every method return data serialized directly to the HTTP response body"
    },
    {
      "question": "What is the correct Spring Boot REST controller method to handle a POST request for creating a new resource?",
      "options": [
        "@GetMapping('/users') public User createUser(@RequestBody User user)",
        "@PostMapping('/users') public ResponseEntity<User> createUser(@RequestBody User user)",
        "@PutMapping('/users') public User createUser(@RequestParam User user)",
        "@CreateMapping('/users') public User createUser(@RequestBody User user)"
      ],
      "correct": "@PostMapping('/users') public ResponseEntity<User> createUser(@RequestBody User user)"
    },
    {
      "question": "What does @RequestBody do in a Spring Boot REST controller method?",
      "options": [
        "It extracts a single field from the request body",
        "It deserializes the HTTP request body (typically JSON) into a Java object",
        "It validates that the request body is not empty",
        "It maps request headers to a Java object"
      ],
      "correct": "It deserializes the HTTP request body (typically JSON) into a Java object"
    },
    {
      "question": "What is ResponseEntity in Spring Boot and why is it used?",
      "options": [
        "A special DTO class that wraps response data",
        "A Spring class that represents the full HTTP response including status code, headers, and body, giving fine-grained control over the response",
        "An interface that must be implemented by all REST controllers",
        "A utility for converting Java objects to JSON"
      ],
      "correct": "A Spring class that represents the full HTTP response including status code, headers, and body, giving fine-grained control over the response"
    },
    {
      "question": "How do you create a REST client in Spring Boot to call an external API?",
      "options": [
        "Using HttpClient from java.net only",
        "Using RestTemplate or the newer WebClient (from Spring WebFlux) to make HTTP requests to external services",
        "Using @FeignClient only, which is mandatory for REST clients",
        "REST clients cannot be created inside Spring Boot applications"
      ],
      "correct": "Using RestTemplate or the newer WebClient (from Spring WebFlux) to make HTTP requests to external services"
    },
    {
      "question": "What is the purpose of Spring Boot Profiles?",
      "options": [
        "To define user profiles for authentication",
        "To allow different configurations (e.g., database URLs, logging levels) to be active for different environments like dev, test, and prod",
        "To configure CPU and memory profiles for the JVM",
        "To define multiple main classes for different entry points"
      ],
      "correct": "To allow different configurations (e.g., database URLs, logging levels) to be active for different environments like dev, test, and prod"
    },
    {
      "question": "How do you activate a specific Spring Boot profile named 'prod'?",
      "options": [
        "By naming the config file application.properties only",
        "By setting spring.profiles.active=prod in application.properties or via the command line as --spring.profiles.active=prod",
        "By annotating the main class with @ActiveProfile('prod')",
        "Profiles are activated automatically based on the OS environment"
      ],
      "correct": "By setting spring.profiles.active=prod in application.properties or via the command line as --spring.profiles.active=prod"
    },
    {
      "question": "What logging framework does Spring Boot use by default, and how do you set the log level for a package?",
      "options": [
        "Log4j by default; set via log4j.properties",
        "SLF4J with Logback by default; set via logging.level.com.example=DEBUG in application.properties",
        "Java Util Logging by default; set via logging.config=logback.xml",
        "Log4j2 by default; set via @LogLevel annotation"
      ],
      "correct": "SLF4J with Logback by default; set via logging.level.com.example=DEBUG in application.properties"
    },
    {
      "question": "What is Spring Boot Actuator used for?",
      "options": [
        "To automate deployment of Spring Boot applications",
        "To provide production-ready features like health checks, metrics, environment info, and monitoring endpoints",
        "To generate REST API documentation automatically",
        "To manage database migrations at startup"
      ],
      "correct": "To provide production-ready features like health checks, metrics, environment info, and monitoring endpoints"
    },
    {
      "question": "What endpoint does Spring Boot Actuator expose to check the application's health status?",
      "options": [
        "/actuator/status",
        "/actuator/health",
        "/actuator/ping",
        "/actuator/alive"
      ],
      "correct": "/actuator/health"
    },
    {
      "question": "What is Spring Security and what does it provide out of the box?",
      "options": [
        "A library for encrypting database passwords only",
        "A comprehensive security framework providing authentication, authorization, CSRF protection, session management, and more",
        "A firewall configuration tool for Spring applications",
        "A security scanner that detects vulnerabilities in Spring code"
      ],
      "correct": "A comprehensive security framework providing authentication, authorization, CSRF protection, session management, and more"
    },
    {
      "question": "What happens when you add spring-boot-starter-security to a Spring Boot project without any additional configuration?",
      "options": [
        "Nothing; security must be manually configured to take effect",
        "All endpoints are secured and Spring generates a default password printed to the console, requiring HTTP Basic authentication",
        "Only the /admin endpoint is secured by default",
        "The application fails to start until a SecurityConfig class is provided"
      ],
      "correct": "All endpoints are secured and Spring generates a default password printed to the console, requiring HTTP Basic authentication"
    },
    {
      "question": "What is Thymeleaf in Spring Boot?",
      "options": [
        "A database migration tool for Spring Boot",
        "A server-side Java template engine that renders HTML views and integrates naturally with Spring MVC",
        "A JavaScript framework bundled with Spring Boot",
        "A REST API testing tool for Spring Boot applications"
      ],
      "correct": "A server-side Java template engine that renders HTML views and integrates naturally with Spring MVC"
    },
    {
      "question": "What is database caching in Spring Boot and which annotation enables method-level caching?",
      "options": [
        "Database caching stores query results in a file; enabled by @FileCacheable",
        "Caching stores the result of expensive method calls in memory; method-level caching is enabled with @Cacheable",
        "Spring Boot caches all database results automatically without configuration",
        "Database caching is only available with Redis and requires @RedisCache"
      ],
      "correct": "Caching stores the result of expensive method calls in memory; method-level caching is enabled with @Cacheable"
    },
    {
      "question": "What is Spring Batch used for?",
      "options": [
        "Running multiple Spring Boot applications simultaneously",
        "Processing large volumes of records in batch jobs with support for reading, processing, writing, retry, and skip logic",
        "Batching multiple REST API calls into one HTTP request",
        "Managing bulk inserts into MongoDB"
      ],
      "correct": "Processing large volumes of records in batch jobs with support for reading, processing, writing, retry, and skip logic"
    },
    {
      "question": "In Spring Boot testing with MockMvc, what does the following code test?\n\nmockMvc.perform(get('/api/users'))\n  .andExpect(status().isOk())\n  .andExpect(jsonPath('$[0].name').value('Alice'));",
      "options": [
        "It sends an actual HTTP GET request to a live server",
        "It performs a mock HTTP GET to /api/users and asserts the response status is 200 and the first element's name is 'Alice'",
        "It tests the database query for the users table",
        "It validates the request body of a POST request"
      ],
      "correct": "It performs a mock HTTP GET to /api/users and asserts the response status is 200 and the first element's name is 'Alice'"
    },
    {
      "question": "What annotation is used to configure a Spring Boot test that loads only the web layer (controllers) without the full application context?",
      "options": [
        "@SpringBootTest",
        "@WebMvcTest",
        "@ContextConfiguration",
        "@MockMvcTest"
      ],
      "correct": "@WebMvcTest"
    },
    {
      "question": "What is Spring JMS and what is it used for?",
      "options": [
        "A Spring module for JSON marshalling and serialisation",
        "A Spring module that simplifies working with Java Message Service (JMS) for asynchronous messaging between applications",
        "A module for managing JavaScript modules in Spring MVC",
        "A module for sending HTTP messages between microservices"
      ],
      "correct": "A Spring module that simplifies working with Java Message Service (JMS) for asynchronous messaging between applications"
    },
    {
      "question": "What annotation is used to mark a Spring method as a JMS message listener?",
      "options": [
        "@JmsConsumer",
        "@MessageHandler",
        "@JmsListener",
        "@QueueListener"
      ],
      "correct": "@JmsListener"
    },
    {
      "question": "What is Swagger (Springdoc/SpringFox) used for in a Spring Boot REST API?",
      "options": [
        "To automatically test all REST endpoints",
        "To automatically generate interactive API documentation from your REST controller code",
        "To secure REST endpoints with OAuth2",
        "To validate request and response JSON schemas"
      ],
      "correct": "To automatically generate interactive API documentation from your REST controller code"
    },
    {
      "question": "What annotation is used in Spring Boot to validate that a request field is not blank?",
      "options": [
        "@Required",
        "@NotEmpty",
        "@NotBlank",
        "@NonNull"
      ],
      "correct": "@NotBlank"
    },
    {
      "question": "How do you trigger Bean Validation in a Spring Boot REST controller for an incoming request body?",
      "options": [
        "Validation happens automatically without any annotation",
        "By adding @Valid or @Validated before the @RequestBody parameter in the controller method",
        "By calling validate() on the object manually inside the method",
        "By configuring a validation.xml file"
      ],
      "correct": "By adding @Valid or @Validated before the @RequestBody parameter in the controller method"
    },
    {
      "question": "What is Spring Data REST and what does it do automatically?",
      "options": [
        "A Spring module for writing raw REST API controllers",
        "A Spring module that automatically exposes Spring Data repositories as HATEOAS-compliant REST endpoints with no controller code needed",
        "A testing framework for REST APIs in Spring Boot",
        "A library that converts Spring MVC controllers to RESTful endpoints"
      ],
      "correct": "A Spring module that automatically exposes Spring Data repositories as HATEOAS-compliant REST endpoints with no controller code needed"
    },
    {
      "question": "What does HATEOAS stand for and what does it mean in a REST API context?",
      "options": [
        "Hypermedia As The Engine Of Application State; API responses include links to related actions/resources, allowing clients to navigate the API dynamically",
        "HTTP And Type-Encoded Object Access Standard; it defines the JSON format for REST responses",
        "High Availability Technology Enabling Online API Services; it ensures uptime",
        "Hypermedia Annotation Technology for Encoding Object And State; it is a Spring-specific standard"
      ],
      "correct": "Hypermedia As The Engine Of Application State; API responses include links to related actions/resources, allowing clients to navigate the API dynamically"
    },
    {
      "question": "What dependency is added to a Spring Boot project to enable Spring Data REST?",
      "options": [
        "spring-boot-starter-web",
        "spring-boot-starter-data-rest",
        "spring-data-rest-webmvc",
        "spring-boot-starter-rest"
      ],
      "correct": "spring-boot-starter-data-rest"
    },
    {
      "question": "By default, what HTTP endpoints does Spring Data REST expose for a repository named 'CustomerRepository' managing 'Customer' entities?",
      "options": [
        "Only /customers (GET and POST)",
        "/customers (GET, POST), /customers/{id} (GET, PUT, PATCH, DELETE)",
        "/api/customer only",
        "Spring Data REST does not expose DELETE by default"
      ],
      "correct": "/customers (GET, POST), /customers/{id} (GET, PUT, PATCH, DELETE)"
    },
    {
      "question": "How do you change the base path for all Spring Data REST endpoints?",
      "options": [
        "By annotating the repository with @BasePath('/api')",
        "By setting spring.data.rest.base-path=/api in application.properties",
        "By overriding the DispatcherServlet mapping",
        "The base path cannot be changed in Spring Data REST"
      ],
      "correct": "By setting spring.data.rest.base-path=/api in application.properties"
    },
    {
      "question": "What annotation is used to customize the path of a Spring Data REST repository endpoint?",
      "options": [
        "@RequestMapping",
        "@RepositoryRestResource(path='...')",
        "@RestResource(path='...')",
        "@EndpointPath"
      ],
      "correct": "@RepositoryRestResource(path='...')"
    },
    {
      "question": "How do you hide a specific Spring Data REST repository method from being exposed as a REST endpoint?",
      "options": [
        "By making the method private",
        "By annotating the method with @RestResource(exported = false)",
        "By removing the method from the repository interface",
        "By adding @Hidden to the repository class"
      ],
      "correct": "By annotating the method with @RestResource(exported = false)"
    },
    {
      "question": "How does Spring Data REST support pagination in list endpoints?",
      "options": [
        "Pagination must be manually implemented in a custom controller",
        "By extending PagingAndSortingRepository, Spring Data REST automatically supports ?page and ?size query parameters",
        "Pagination is not supported by Spring Data REST",
        "By configuring a @Pageable annotation on the repository interface"
      ],
      "correct": "By extending PagingAndSortingRepository, Spring Data REST automatically supports ?page and ?size query parameters"
    },
    {
      "question": "What query parameter is used to sort results in a Spring Data REST endpoint?",
      "options": [
        "?orderBy=fieldName",
        "?sortBy=fieldName",
        "?sort=fieldName,asc",
        "?order=fieldName&direction=asc"
      ],
      "correct": "?sort=fieldName,asc"
    },
    {
      "question": "How do you customize JSON serialization in Spring Data REST, for example to rename a JSON field?",
      "options": [
        "By modifying the Spring Data REST source code",
        "By using Jackson annotations such as @JsonProperty on entity fields to control JSON output",
        "By configuring a custom serializer in application.properties",
        "JSON field names always match Java field names and cannot be changed"
      ],
      "correct": "By using Jackson annotations such as @JsonProperty on entity fields to control JSON output"
    },
    {
      "question": "What does @JsonIgnore do when applied to an entity field in a Spring Data REST API?",
      "options": [
        "It marks the field as required in the JSON input",
        "It excludes the field from both JSON serialization (output) and deserialization (input)",
        "It converts the field value to null in the JSON output",
        "It only hides the field from GET responses but includes it in POST"
      ],
      "correct": "It excludes the field from both JSON serialization (output) and deserialization (input)"
    },
    {
      "question": "How do you define a custom finder method in a Spring Data REST repository?\n\nList<Customer> findByLastName(@Param('name') String lastName);",
      "options": [
        "It cannot be done; Spring Data REST only supports findAll and findById",
        "Spring Data REST automatically exposes this as a search endpoint at /customers/search/findByLastName?name=Smith",
        "The method requires a custom @Controller to be exposed as a REST endpoint",
        "The method must be annotated with @GetMapping to work"
      ],
      "correct": "Spring Data REST automatically exposes this as a search endpoint at /customers/search/findByLastName?name=Smith"
    },
    {
      "question": "What annotation is used to expose a custom controller method as part of a Spring Data REST endpoint?",
      "options": [
        "@RepositoryRestController",
        "@RestDataController",
        "@DataRestEndpoint",
        "@SpringDataController"
      ],
      "correct": "@RepositoryRestController"
    },
    {
      "question": "How do you secure a specific Spring Data REST endpoint in a Spring Security configuration?",
      "options": [
        "By annotating the repository with @Secured",
        "By configuring HttpSecurity in a SecurityFilterChain to require authentication for specific URL patterns like /api/customers/**",
        "Spring Data REST endpoints cannot be secured individually",
        "By setting spring.data.rest.secure=true in application.properties"
      ],
      "correct": "By configuring HttpSecurity in a SecurityFilterChain to require authentication for specific URL patterns like /api/customers/**"
    },
    {
      "question": "What is a microservice architecture and how does Spring Boot support it?",
      "options": [
        "A single large application; Spring Boot provides tools to compress it",
        "An architecture where an application is composed of small, independently deployable services; Spring Boot supports it with embedded servers, Spring Cloud integration, and easy REST API creation",
        "A database-centric architecture; Spring Boot supports it through Spring Data",
        "An architecture only for mobile apps; Spring Boot provides REST endpoints for them"
      ],
      "correct": "An architecture where an application is composed of small, independently deployable services; Spring Boot supports it with embedded servers, Spring Cloud integration, and easy REST API creation"
    },
    {
      "question": "What is the purpose of @Entity and @Table annotations in a Spring Boot JPA entity class?",
      "options": [
        "@Entity marks a class as a managed Spring bean; @Table defines its REST endpoint",
        "@Entity marks a Java class as a JPA entity mapped to a database table; @Table specifies the table name when it differs from the class name",
        "@Table creates the database table at startup; @Entity defines validation rules",
        "They are only used with Spring Data REST and not with regular Spring Data JPA"
      ],
      "correct": "@Entity marks a Java class as a JPA entity mapped to a database table; @Table specifies the table name when it differs from the class name"
    },
    {
      "question": "What does the following Spring Boot JPA configuration property do?\n\nspring.jpa.hibernate.ddl-auto=update",
      "options": [
        "It drops and recreates the database schema on every startup",
        "It automatically updates the database schema to reflect entity changes without dropping existing data",
        "It disables automatic schema management",
        "It validates the schema against entities but makes no changes"
      ],
      "correct": "It automatically updates the database schema to reflect entity changes without dropping existing data"
    },
    {
      "question": "What is the N+1 query problem in JPA and how can it be avoided?",
      "options": [
        "When a query returns N+1 more rows than expected; fixed by adding LIMIT clauses",
        "When fetching N entities results in N additional queries to load their associations; avoided by using JOIN FETCH in JPQL or setting FetchType.EAGER thoughtfully",
        "When N+1 database connections are opened simultaneously; fixed by connection pooling",
        "A problem unique to Spring Data REST pagination; fixed by changing the page size"
      ],
      "correct": "When fetching N entities results in N additional queries to load their associations; avoided by using JOIN FETCH in JPQL or setting FetchType.EAGER thoughtfully"
    },
    {
      "question": "What does @OneToMany(mappedBy = 'customer') signify in a JPA entity?",
      "options": [
        "The current entity has one record for every many customers",
        "The current entity has a one-to-many relationship with another entity, and 'customer' is the field in the other entity that owns the foreign key",
        "It creates a new table called 'customer' in the database",
        "It restricts the relationship to a maximum of one record"
      ],
      "correct": "The current entity has a one-to-many relationship with another entity, and 'customer' is the field in the other entity that owns the foreign key"
    },
    {
      "question": "In Spring Boot, what does @MockBean do in a unit test class?",
      "options": [
        "It creates a real instance of the bean in the test context",
        "It adds a Mockito mock for the specified bean into the Spring application context, replacing any existing bean of that type",
        "It creates a mock HTTP server for testing REST endpoints",
        "It is equivalent to @Mock from Mockito and only works outside Spring context"
      ],
      "correct": "It adds a Mockito mock for the specified bean into the Spring application context, replacing any existing bean of that type"
    },
    {
      "question": "What is the purpose of @Transactional on a test method in Spring Boot?",
      "options": [
        "It makes the test run faster by batching database operations",
        "It wraps the test in a transaction that is automatically rolled back after the test completes, keeping the database clean",
        "It commits all changes made during the test to the real database",
        "It is required for all tests that access the database"
      ],
      "correct": "It wraps the test in a transaction that is automatically rolled back after the test completes, keeping the database clean"
    },
    {
      "question": "Which HTTP status code should a Spring Boot REST API return when a requested resource is not found?",
      "options": [
        "400 Bad Request",
        "403 Forbidden",
        "404 Not Found",
        "500 Internal Server Error"
      ],
      "correct": "404 Not Found"
    },
    {
      "question": "How do you handle exceptions globally in a Spring Boot REST API?",
      "options": [
        "By wrapping every controller method in a try-catch block",
        "By using @ControllerAdvice with @ExceptionHandler methods that intercept exceptions thrown from any controller",
        "By configuring a global exception handler in application.properties",
        "Spring Boot automatically handles all exceptions with appropriate HTTP status codes"
      ],
      "correct": "By using @ControllerAdvice with @ExceptionHandler methods that intercept exceptions thrown from any controller"
    },
    {
      "question": "What does the following Spring Boot code accomplish?\n\n@ExceptionHandler(ResourceNotFoundException.class)\npublic ResponseEntity<String> handleNotFound(ResourceNotFoundException ex) {\n    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());\n}",
      "options": [
        "It logs the exception to a file",
        "It intercepts ResourceNotFoundException anywhere in the application and returns a 404 HTTP response with the exception message",
        "It rethrows the exception after logging it",
        "It only handles the exception for the controller it is defined in"
      ],
      "correct": "It intercepts ResourceNotFoundException anywhere in the application and returns a 404 HTTP response with the exception message"
    },
    {
      "question": "What is the purpose of @Column(nullable = false, unique = true) on a JPA entity field?",
      "options": [
        "It applies validation at the Java layer only",
        "It maps the field to a database column with NOT NULL and UNIQUE constraints at the schema level",
        "It makes the field required in JSON input for REST APIs",
        "It prevents the field from being serialized to JSON"
      ],
      "correct": "It maps the field to a database column with NOT NULL and UNIQUE constraints at the schema level"
    },
    {
      "question": "In Spring Data JPA, what is the difference between save() and saveAndFlush()?",
      "options": [
        "save() persists only new entities; saveAndFlush() also updates existing ones",
        "save() schedules the changes in the persistence context; saveAndFlush() immediately synchronizes changes to the database",
        "saveAndFlush() is deprecated; save() should always be used",
        "They are identical in behaviour"
      ],
      "correct": "save() schedules the changes in the persistence context; saveAndFlush() immediately synchronizes changes to the database"
    },
    {
      "question": "What does the following Spring AOP expression match?\n\n@Pointcut('execution(* com.example.service.*.*(..))')",
      "options": [
        "All methods in the com.example package only",
        "All methods in all classes within the com.example.service package, with any return type and any arguments",
        "Only public methods in com.example.service classes",
        "All constructors in com.example.service classes"
      ],
      "correct": "All methods in all classes within the com.example.service package, with any return type and any arguments"
    },
    {
      "question": "What is the @Value annotation used for in Spring?",
      "options": [
        "To define the default value for a database column",
        "To inject a value from application.properties, a system property, or a Spring Expression directly into a field",
        "To mark a method as a computed property",
        "To assign a value to a bean at definition time in XML"
      ],
      "correct": "To inject a value from application.properties, a system property, or a Spring Expression directly into a field"
    },
    {
      "question": "What does @ConfigurationProperties(prefix = 'app.mail') do in Spring Boot?",
      "options": [
        "It reads only the app.mail entry from application.properties",
        "It binds all properties with the prefix 'app.mail' from application.properties to the fields of the annotated class",
        "It configures the mail server for the application automatically",
        "It creates a new properties file for mail configuration"
      ],
      "correct": "It binds all properties with the prefix 'app.mail' from application.properties to the fields of the annotated class"
    },
    {
      "question": "What is the role of the PlatformTransactionManager in Spring?",
      "options": [
        "It manages concurrent HTTP requests on the platform",
        "It is the central abstraction for transaction management, used by @Transactional to begin, commit, and rollback transactions",
        "It manages the lifecycle of all Spring beans",
        "It handles database connection pooling"
      ],
      "correct": "It is the central abstraction for transaction management, used by @Transactional to begin, commit, and rollback transactions"
    },
    {
      "question": "What is lazy loading vs. eager loading in JPA, and what are the defaults for @ManyToOne and @OneToMany?",
      "options": [
        "Both default to LAZY loading",
        "Lazy loading fetches associations only when accessed; eager loads immediately. @ManyToOne defaults to EAGER; @OneToMany defaults to LAZY",
        "Both default to EAGER loading",
        "Lazy vs eager only matters for Spring Data REST, not regular JPA"
      ],
      "correct": "Lazy loading fetches associations only when accessed; eager loads immediately. @ManyToOne defaults to EAGER; @OneToMany defaults to LAZY"
    },
    {
      "question": "In Spring Boot, what does the following test annotation combination do?\n\n@SpringBootTest\n@AutoConfigureMockMvc",
      "options": [
        "Loads only the web layer without starting a server",
        "Loads the full application context and auto-configures a MockMvc instance for integration testing the web layer",
        "Creates a real HTTP server on a random port for testing",
        "Loads only the service and repository layers without the web layer"
      ],
      "correct": "Loads the full application context and auto-configures a MockMvc instance for integration testing the web layer"
    },
    {
      "question": "What is the purpose of the @Param annotation in a Spring Data JPA @Query method?\n\n@Query('SELECT u FROM User u WHERE u.email = :email')\nUser findByEmail(@Param('email') String email);",
      "options": [
        "It marks the parameter as required at runtime",
        "It binds the method parameter to the named parameter :email in the JPQL query",
        "It validates that the email parameter is a valid email format",
        "It is only needed for native SQL queries, not JPQL"
      ],
      "correct": "It binds the method parameter to the named parameter :email in the JPQL query"
    },
    {
      "question": "What is the difference between PUT and PATCH in a RESTful API built with Spring Boot?",
      "options": [
        "PUT is for creating resources; PATCH is for deleting them",
        "PUT replaces the entire resource; PATCH applies a partial update to specific fields only",
        "They are interchangeable; the choice is purely stylistic",
        "PATCH is not supported natively in Spring Boot"
      ],
      "correct": "PUT replaces the entire resource; PATCH applies a partial update to specific fields only"
    },
    {
      "question": "In a Spring Boot project, what does the following property do?\n\nspring.jpa.show-sql=true",
      "options": [
        "It enables the H2 console for viewing the database",
        "It logs all SQL statements generated by Hibernate to the console",
        "It validates all SQL queries at startup",
        "It shows slow SQL queries only"
      ],
      "correct": "It logs all SQL statements generated by Hibernate to the console"
    },
    {
      "question": "What is the correct way to inject a property value with a default fallback in Spring Boot using @Value?",
      "options": [
        "@Value('${app.timeout}') private int timeout;",
        "@Value('${app.timeout:30}') private int timeout;",
        "@Value('${app.timeout || 30}') private int timeout;",
        "@Value('${app.timeout} default 30') private int timeout;"
      ],
      "correct": "@Value('${app.timeout:30}') private int timeout;"
    },
    {
      "question": "What does Spring Data REST return in the response body when you POST to create a new entity?",
      "options": [
        "Only the HTTP 201 status with no body",
        "The created entity as JSON with its generated ID and HATEOAS links",
        "A plain string confirmation message",
        "The entire list of entities after creation"
      ],
      "correct": "The created entity as JSON with its generated ID and HATEOAS links"
    },
    {
      "question": "What does @GeneratedValue(strategy = GenerationType.IDENTITY) on a JPA entity's @Id field do?",
      "options": [
        "It generates a UUID for the ID field",
        "It delegates ID generation to the database's auto-increment column",
        "It generates IDs using a sequence table managed by Hibernate",
        "It requires the application to set the ID before saving"
      ],
      "correct": "It delegates ID generation to the database's auto-increment column"
    },
    {
      "question": "In Spring Security, what is the role of a UserDetailsService?",
      "options": [
        "To store user data in session memory",
        "To load user-specific data (such as username, password, and roles) during authentication",
        "To generate JWT tokens for authenticated users",
        "To configure URL security rules"
      ],
      "correct": "To load user-specific data (such as username, password, and roles) during authentication"
    },
    {
      "question": "What does the following Spring Security configuration snippet accomplish?\n\nhttp.authorizeHttpRequests()\n  .requestMatchers('/api/public/**').permitAll()\n  .anyRequest().authenticated();",
      "options": [
        "It blocks all requests to /api/public/** and allows everything else",
        "It allows unauthenticated access to /api/public/** endpoints and requires authentication for all other requests",
        "It applies HTTPS to all /api/public/** endpoints",
        "It logs all requests to /api/public/** for auditing"
      ],
      "correct": "It allows unauthenticated access to /api/public/** endpoints and requires authentication for all other requests"
    }
  ],
  "typescript": [
    {
      "question": "What is the primary purpose of TypeScript over plain JavaScript?",
      "options": [
        "TypeScript runs faster than JavaScript at runtime",
        "TypeScript adds static type checking, enabling errors to be caught at compile time rather than runtime",
        "TypeScript replaces JavaScript entirely in modern browsers",
        "TypeScript is required for Node.js applications"
      ],
      "correct": "TypeScript adds static type checking, enabling errors to be caught at compile time rather than runtime"
    },
    {
      "question": "What does the TypeScript compiler (tsc) produce as output?",
      "options": [
        "Bytecode that runs directly in the browser",
        "A binary executable",
        "Plain JavaScript files",
        "A TypeScript declaration file (.d.ts) only"
      ],
      "correct": "Plain JavaScript files"
    },
    {
      "question": "What is the difference between 'interface' and 'type' in TypeScript?",
      "options": [
        "They are completely identical and interchangeable in all cases",
        "Interfaces can be extended and merged (declaration merging); type aliases are more flexible and can represent unions, intersections, and primitives",
        "Type aliases can only represent primitive types",
        "Interfaces are used at runtime; type aliases are erased before compilation"
      ],
      "correct": "Interfaces can be extended and merged (declaration merging); type aliases are more flexible and can represent unions, intersections, and primitives"
    },
    {
      "question": "What will TypeScript infer as the type of 'result' in the following code?\n\nconst result = [1, 2, 3].map(x => x.toString());",
      "options": [
        "number[]",
        "any[]",
        "string[]",
        "Array<number | string>"
      ],
      "correct": "string[]"
    },
    {
      "question": "What is a 'union type' in TypeScript?",
      "options": [
        "A type that combines two interfaces into one",
        "A type that allows a value to be one of several specified types",
        "A type used exclusively with class inheritance",
        "A type that enforces all properties to be optional"
      ],
      "correct": "A type that allows a value to be one of several specified types"
    },
    {
      "question": "What does the following TypeScript code do?\n\nfunction padLeft(value: string, padding: string | number): string {\n  if (typeof padding === 'number') {\n    return ' '.repeat(padding) + value;\n  }\n  return padding + value;\n}",
      "options": [
        "It causes a compile error because union types cannot be used in if statements",
        "It uses a type guard (typeof) to narrow the type of 'padding' within each branch",
        "It converts 'padding' to a string in both branches",
        "It is invalid TypeScript because the return type is ambiguous"
      ],
      "correct": "It uses a type guard (typeof) to narrow the type of 'padding' within each branch"
    },
    {
      "question": "What is the 'any' type in TypeScript and why should it generally be avoided?",
      "options": [
        "'any' means the variable must accept all primitive types only",
        "'any' opts out of type checking entirely, removing all compile-time safety and defeating the purpose of TypeScript",
        "'any' is the default type for all variables in TypeScript",
        "'any' slows down compilation significantly"
      ],
      "correct": "'any' opts out of type checking entirely, removing all compile-time safety and defeating the purpose of TypeScript"
    },
    {
      "question": "What is the 'unknown' type in TypeScript, and how does it differ from 'any'?",
      "options": [
        "They are identical; 'unknown' is just a newer alias for 'any'",
        "'unknown' is a type-safe counterpart to 'any'; you cannot perform operations on an 'unknown' value without first narrowing its type",
        "'unknown' can only be used as a function return type",
        "'unknown' automatically converts to 'string' when used in expressions"
      ],
      "correct": "'unknown' is a type-safe counterpart to 'any'; you cannot perform operations on an 'unknown' value without first narrowing its type"
    },
    {
      "question": "What is the output type inferred by TypeScript for this function?\n\nfunction throwError(message: string): never {\n  throw new Error(message);\n}",
      "options": [
        "void",
        "undefined",
        "never",
        "any"
      ],
      "correct": "never"
    },
    {
      "question": "What is the difference between 'void' and 'never' return types in TypeScript?",
      "options": [
        "They are the same; both mean the function returns nothing",
        "'void' means the function returns no useful value (may return undefined); 'never' means the function never returns at all (throws or runs forever)",
        "'never' means the function returns null; 'void' means it returns undefined",
        "'never' is used for async functions; 'void' for synchronous ones"
      ],
      "correct": "'void' means the function returns no useful value (may return undefined); 'never' means the function never returns at all (throws or runs forever)"
    },
    {
      "question": "What does the '?' symbol mean when used in a TypeScript interface property, as in: name?: string?",
      "options": [
        "The property must be either a string or undefined, but is required",
        "The property is optional and may be absent from the object",
        "The property is nullable (string | null)",
        "The property is read-only"
      ],
      "correct": "The property is optional and may be absent from the object"
    },
    {
      "question": "What does the 'readonly' modifier do in a TypeScript interface or class?",
      "options": [
        "Makes the property accessible only from within the class",
        "Prevents the property from being modified after it is initially set",
        "Makes the property enumerable in for...in loops",
        "Marks the property as deprecated"
      ],
      "correct": "Prevents the property from being modified after it is initially set"
    },
    {
      "question": "What will the following TypeScript code produce?\n\ninterface Animal { name: string; }\ninterface Dog extends Animal { breed: string; }\n\nconst myDog: Dog = { name: 'Rex', breed: 'Labrador' };\nconsole.log(myDog.name);",
      "options": [
        "Compile error: Dog cannot extend Animal",
        "Rex",
        "undefined",
        "Labrador"
      ],
      "correct": "Rex"
    },
    {
      "question": "What is a TypeScript 'generic' and what problem does it solve?",
      "options": [
        "A generic is a class that can only be instantiated once",
        "A generic allows you to write reusable, type-safe code that works with any type without sacrificing type information",
        "A generic is TypeScript's version of JavaScript's 'any' type",
        "A generic auto-infers types from function arguments only"
      ],
      "correct": "A generic allows you to write reusable, type-safe code that works with any type without sacrificing type information"
    },
    {
      "question": "What is the type of 'output' in the following code?\n\nfunction identity<T>(arg: T): T {\n  return arg;\n}\nconst output = identity('hello');",
      "options": [
        "any",
        "T",
        "string",
        "unknown"
      ],
      "correct": "string"
    },
    {
      "question": "What does the following TypeScript generic constraint do?\n\nfunction getProperty<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }",
      "options": [
        "It restricts T to only plain objects",
        "It ensures K must be a valid key of T, making the key lookup type-safe",
        "It causes a compile error because generics cannot use 'extends'",
        "It creates a new type that combines T and K"
      ],
      "correct": "It ensures K must be a valid key of T, making the key lookup type-safe"
    },
    {
      "question": "What is a TypeScript 'enum' and what does the following code output at runtime?\n\nenum Direction { Up = 1, Down, Left, Right }\nconsole.log(Direction.Left);",
      "options": [
        "2",
        "3",
        "'Left'",
        "undefined"
      ],
      "correct": "3"
    },
    {
      "question": "What is the difference between a 'const enum' and a regular 'enum' in TypeScript?",
      "options": [
        "const enums support string values; regular enums only support numbers",
        "const enums are inlined at compile time (no runtime object is generated); regular enums produce a JavaScript object at runtime",
        "const enums cannot be used in switch statements",
        "They are identical; 'const' is just a style convention"
      ],
      "correct": "const enums are inlined at compile time (no runtime object is generated); regular enums produce a JavaScript object at runtime"
    },
    {
      "question": "What is an 'intersection type' in TypeScript and how is it written?",
      "options": [
        "A type that can be either type A or type B, written as A | B",
        "A type that combines multiple types into one, requiring all properties from each, written as A & B",
        "A type shared between two interfaces, written as A && B",
        "A type that removes overlapping properties between A and B"
      ],
      "correct": "A type that combines multiple types into one, requiring all properties from each, written as A & B"
    },
    {
      "question": "What does the TypeScript 'as' keyword do in this code?\n\nconst input = document.getElementById('name') as HTMLInputElement;",
      "options": [
        "It casts the element to HTMLInputElement at runtime, changing its type",
        "It is a type assertion that tells TypeScript to treat the value as HTMLInputElement at compile time, with no runtime effect",
        "It throws an error if the element is not an HTMLInputElement",
        "It converts the element to a different type"
      ],
      "correct": "It is a type assertion that tells TypeScript to treat the value as HTMLInputElement at compile time, with no runtime effect"
    },
    {
      "question": "What is a 'discriminated union' (tagged union) in TypeScript?",
      "options": [
        "A union where TypeScript automatically removes invalid types",
        "A pattern where each union member has a common literal type property (discriminant) used for type narrowing in switch/if statements",
        "A union type that only allows primitive types",
        "A union that is resolved at compile time and removed from output"
      ],
      "correct": "A pattern where each union member has a common literal type property (discriminant) used for type narrowing in switch/if statements"
    },
    {
      "question": "What does the following TypeScript code demonstrate?\n\ntype Shape =\n  | { kind: 'circle'; radius: number }\n  | { kind: 'square'; side: number };\n\nfunction area(shape: Shape): number {\n  switch (shape.kind) {\n    case 'circle': return Math.PI * shape.radius ** 2;\n    case 'square': return shape.side ** 2;\n  }\n}",
      "options": [
        "A generic function with constrained types",
        "A discriminated union with exhaustive type narrowing via a switch statement",
        "An interface with two optional properties",
        "A type alias that requires both circle and square properties"
      ],
      "correct": "A discriminated union with exhaustive type narrowing via a switch statement"
    },
    {
      "question": "What is the TypeScript 'Partial<T>' utility type?",
      "options": [
        "A type that makes all properties of T required",
        "A type that makes all properties of T optional",
        "A type that picks only the first half of T's properties",
        "A type that makes all properties of T readonly"
      ],
      "correct": "A type that makes all properties of T optional"
    },
    {
      "question": "What does 'Required<T>' do, and how does it relate to 'Partial<T>'?",
      "options": [
        "Required<T> is identical to Partial<T>",
        "Required<T> makes all optional properties of T mandatory; it is the inverse of Partial<T>",
        "Required<T> adds new required properties to T",
        "Required<T> removes all optional properties from T entirely"
      ],
      "correct": "Required<T> makes all optional properties of T mandatory; it is the inverse of Partial<T>"
    },
    {
      "question": "What does the 'Pick<T, K>' utility type do?",
      "options": [
        "Removes the properties K from type T",
        "Creates a new type by selecting only the specified properties K from type T",
        "Picks the first K properties alphabetically from T",
        "Makes only properties K optional in T"
      ],
      "correct": "Creates a new type by selecting only the specified properties K from type T"
    },
    {
      "question": "What is the result of the following TypeScript type?\n\ntype UserPreview = Pick<{ id: number; name: string; email: string; age: number }, 'id' | 'name'>;",
      "options": [
        "{ id: number; name: string; email: string; age: number }",
        "{ id: number; name: string }",
        "{ email: string; age: number }",
        "Compile error: Pick requires all keys"
      ],
      "correct": "{ id: number; name: string }"
    },
    {
      "question": "What does the 'Omit<T, K>' utility type do?",
      "options": [
        "Creates a type with only the properties K from T",
        "Creates a type with all properties of T except those specified in K",
        "Makes properties K required in T",
        "Omit is not a valid TypeScript utility type"
      ],
      "correct": "Creates a type with all properties of T except those specified in K"
    },
    {
      "question": "What is the 'Record<K, V>' utility type used for?",
      "options": [
        "To record all type errors at compile time",
        "To create a type with keys of type K and values of type V",
        "To merge two records together",
        "To create a read-only dictionary"
      ],
      "correct": "To create a type with keys of type K and values of type V"
    },
    {
      "question": "What is a 'type guard' in TypeScript and what is an example of one?",
      "options": [
        "A special syntax to bypass type checking in specific blocks",
        "A runtime check that narrows the type within a conditional block, e.g. typeof x === 'string' or x instanceof Date",
        "A compiler option to enforce stricter type rules",
        "A function decorator that validates types at runtime"
      ],
      "correct": "A runtime check that narrows the type within a conditional block, e.g. typeof x === 'string' or x instanceof Date"
    },
    {
      "question": "What does a user-defined type guard function with the return type 'arg is Type' do?\n\nfunction isString(arg: unknown): arg is string {\n  return typeof arg === 'string';\n}",
      "options": [
        "It throws an error if arg is not a string",
        "It narrows the type of arg to string in any code block where the function returns true",
        "It converts arg to a string if it is not already",
        "It is a compile-time-only assertion with no runtime behavior"
      ],
      "correct": "It narrows the type of arg to string in any code block where the function returns true"
    },
    {
      "question": "What is the purpose of 'declaration files' (.d.ts) in TypeScript?",
      "options": [
        "To declare variables globally across all TypeScript files",
        "To provide type information for JavaScript libraries that don't have TypeScript source, enabling type checking when using them",
        "To declare all enums and interfaces in one place",
        "To replace tsconfig.json for configuration"
      ],
      "correct": "To provide type information for JavaScript libraries that don't have TypeScript source, enabling type checking when using them"
    },
    {
      "question": "What is the role of the 'tsconfig.json' file in a TypeScript project?",
      "options": [
        "To define npm scripts for the project",
        "To configure the TypeScript compiler options such as target ECMAScript version, module system, strictness, and output directory",
        "To list all TypeScript files manually for compilation",
        "To store type declarations for third-party libraries"
      ],
      "correct": "To configure the TypeScript compiler options such as target ECMAScript version, module system, strictness, and output directory"
    },
    {
      "question": "What does enabling 'strict: true' in tsconfig.json do?",
      "options": [
        "It enables only the 'noImplicitAny' check",
        "It activates a set of strict type-checking options including noImplicitAny, strictNullChecks, strictFunctionTypes, and others",
        "It prevents any JavaScript files from being included in the project",
        "It makes all TypeScript errors into warnings instead"
      ],
      "correct": "It activates a set of strict type-checking options including noImplicitAny, strictNullChecks, strictFunctionTypes, and others"
    },
    {
      "question": "What does 'strictNullChecks' enforce in TypeScript?",
      "options": [
        "That null and undefined are not allowed anywhere in the code",
        "That null and undefined are not assignable to other types unless explicitly included in the type, preventing null reference errors",
        "That all functions must explicitly return null",
        "That all variables must be initialized with a non-null value"
      ],
      "correct": "That null and undefined are not assignable to other types unless explicitly included in the type, preventing null reference errors"
    },
    {
      "question": "What is the non-null assertion operator (!) in TypeScript and when should it be used with caution?\n\nconst el = document.getElementById('app')!;",
      "options": [
        "It converts the value to a boolean",
        "It tells TypeScript the value is definitely not null or undefined, bypassing null checks — it should be used sparingly since it removes safety guarantees",
        "It throws a runtime error if the value is null",
        "It is shorthand for the nullish coalescing operator"
      ],
      "correct": "It tells TypeScript the value is definitely not null or undefined, bypassing null checks — it should be used sparingly since it removes safety guarantees"
    },
    {
      "question": "What is a 'mapped type' in TypeScript? What does the following produce?\n\ntype Readonly<T> = { readonly [K in keyof T]: T[K] };",
      "options": [
        "It maps over an array of type T at runtime",
        "It creates a new type where every property of T is made readonly by iterating over T's keys",
        "It creates a read-only array from T",
        "It converts all T's values to string"
      ],
      "correct": "It creates a new type where every property of T is made readonly by iterating over T's keys"
    },
    {
      "question": "What is a 'conditional type' in TypeScript?\n\ntype IsString<T> = T extends string ? 'yes' : 'no';",
      "options": [
        "A type that changes based on runtime conditions",
        "A type that evaluates at compile time based on a condition, resolving to one type or another depending on whether T satisfies the constraint",
        "A type that is optional if a condition is false",
        "An if-else statement inside a type alias"
      ],
      "correct": "A type that evaluates at compile time based on a condition, resolving to one type or another depending on whether T satisfies the constraint"
    },
    {
      "question": "What does the 'infer' keyword do inside a conditional type?",
      "options": [
        "It tells TypeScript to infer the generic parameter from usage",
        "It allows TypeScript to extract and capture a type within a conditional type expression",
        "It forces TypeScript to infer the return type of a function",
        "It is used to declare a type variable in a regular type alias"
      ],
      "correct": "It allows TypeScript to extract and capture a type within a conditional type expression"
    },
    {
      "question": "What is the 'ReturnType<T>' utility type?\n\nfunction greet(name: string): string { return `Hello ${name}`; }\ntype R = ReturnType<typeof greet>;",
      "options": [
        "R is string",
        "R is (name: string) => string",
        "R is any",
        "R is void"
      ],
      "correct": "R is string"
    },
    {
      "question": "What are TypeScript decorators and where are they commonly used?",
      "options": [
        "Decorators are a CSS-in-JS feature for TypeScript components",
        "Decorators are special syntax (@expression) that can be applied to classes, methods, properties, or parameters to add metadata or modify behavior — commonly used in frameworks like Angular and NestJS",
        "Decorators are TypeScript's version of Python's list comprehensions",
        "Decorators are compile-time macros that expand to multiple lines of code"
      ],
      "correct": "Decorators are special syntax (@expression) that can be applied to classes, methods, properties, or parameters to add metadata or modify behavior — commonly used in frameworks like Angular and NestJS"
    },
    {
      "question": "What does TypeScript's 'access modifiers' (public, private, protected) do in a class?",
      "options": [
        "They control network access permissions for class methods",
        "They control the visibility of class members: public is accessible anywhere, private only within the class, protected within the class and subclasses",
        "They only affect TypeScript compilation and are enforced at runtime in JavaScript",
        "They are optional hints with no compile-time enforcement"
      ],
      "correct": "They control the visibility of class members: public is accessible anywhere, private only within the class, protected within the class and subclasses"
    },
    {
      "question": "What is the TypeScript 'abstract' class and what distinguishes it from a regular class?",
      "options": [
        "An abstract class can be instantiated directly; a regular class cannot",
        "An abstract class cannot be instantiated directly and may contain abstract methods that must be implemented by derived classes",
        "An abstract class is a class with all optional properties",
        "Abstract classes are the same as interfaces"
      ],
      "correct": "An abstract class cannot be instantiated directly and may contain abstract methods that must be implemented by derived classes"
    },
    {
      "question": "What does the following TypeScript code demonstrate and will it compile?\n\nclass Animal {\n  constructor(private name: string) {}\n  speak(): string { return `${this.name} makes a noise.`; }\n}\nconst a = new Animal('Dog');\nconsole.log(a.name);",
      "options": [
        "It compiles and outputs 'Dog'",
        "It causes a compile error because 'name' is private and cannot be accessed outside the class",
        "It outputs undefined because private fields are deleted at runtime",
        "It compiles but throws a runtime error"
      ],
      "correct": "It causes a compile error because 'name' is private and cannot be accessed outside the class"
    },
    {
      "question": "What is 'declaration merging' in TypeScript and which construct supports it?",
      "options": [
        "Combining two .ts files into one during compilation",
        "The ability to define the same interface multiple times and have TypeScript merge them into a single definition — supported by interfaces, not type aliases",
        "Merging two type aliases together using the & operator",
        "Overloading a function with different signatures"
      ],
      "correct": "The ability to define the same interface multiple times and have TypeScript merge them into a single definition — supported by interfaces, not type aliases"
    },
    {
      "question": "What does the following code output and why?\n\ntype Flatten<T> = T extends Array<infer Item> ? Item : T;\ntype Str = Flatten<string[]>;\ntype Num = Flatten<number>;",
      "options": [
        "Str is string[], Num is never",
        "Str is string, Num is number",
        "Str is any, Num is any",
        "Compile error: infer cannot be used with built-in types"
      ],
      "correct": "Str is string, Num is number"
    },
    {
      "question": "What is the 'keyof' operator in TypeScript?",
      "options": [
        "A function that returns all keys of an object at runtime",
        "A type operator that produces a union of the string literal types of an object type's keys",
        "A method on the Object prototype available in TypeScript",
        "A way to define allowed keys for a Record type"
      ],
      "correct": "A type operator that produces a union of the string literal types of an object type's keys"
    },
    {
      "question": "What type does 'keyof { name: string; age: number }' produce?",
      "options": [
        "string",
        "string | number",
        "'name' | 'age'",
        "{ name: string; age: number }"
      ],
      "correct": "'name' | 'age'"
    },
    {
      "question": "What is 'module augmentation' in TypeScript?",
      "options": [
        "Adding new files to an existing npm package",
        "Extending an existing module's types from outside, commonly used to add properties to third-party library types (e.g. adding fields to Express's Request interface)",
        "Augmenting a class with new methods using decorators",
        "Merging two npm packages at compile time"
      ],
      "correct": "Extending an existing module's types from outside, commonly used to add properties to third-party library types (e.g. adding fields to Express's Request interface)"
    },
    {
      "question": "What does the 'satisfies' operator (introduced in TypeScript 4.9) do?\n\nconst palette = {\n  red: [255, 0, 0],\n  green: '#00ff00',\n} satisfies Record<string, string | number[]>;",
      "options": [
        "It casts 'palette' to Record<string, string | number[]>, losing specific property types",
        "It validates that 'palette' conforms to the type while preserving the more specific inferred types of each property",
        "It is identical to using 'as' for type assertions",
        "It throws a runtime error if palette does not match the type"
      ],
      "correct": "It validates that 'palette' conforms to the type while preserving the more specific inferred types of each property"
    },
    {
      "question": "What is the TypeScript 'Exclude<T, U>' utility type?\n\ntype T = Exclude<'a' | 'b' | 'c', 'a' | 'b'>;",
      "options": [
        "T is 'a' | 'b'",
        "T is 'a' | 'b' | 'c'",
        "T is 'c'",
        "T is never"
      ],
      "correct": "T is 'c'"
    }
  ]
};