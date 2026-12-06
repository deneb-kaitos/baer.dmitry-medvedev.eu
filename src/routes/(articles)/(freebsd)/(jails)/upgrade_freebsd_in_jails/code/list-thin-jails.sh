mount -p | awk '$1 == "/jails/datacenter/profiles/thin_node/root" && $2 ~ /\/root\/\.base$/ {
    n = split($2, path, "/")
    print path[n - 2]
}'
