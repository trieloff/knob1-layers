#!/bin/sh
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for suite in engine lights controls correction punctuation emoji display charging approval; do
    "${CXX:-c++}" -std=c++17 -Wall -Wextra -Werror -pedantic -fsanitize=address,undefined -O1 -g "tests/$suite.cpp" -o "$tmp/$suite"
    "$tmp/$suite"
done
